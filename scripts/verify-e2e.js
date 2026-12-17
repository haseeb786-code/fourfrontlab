const http = require('node:http')
const port = Number(process.env.TEST_PORT || 3000)
const adminEmail = process.env.ADMIN_EMAIL
const adminPassword = process.env.ADMIN_PASSWORD

if (!adminEmail || !adminPassword) {
  console.error('Provision a test administrator and set ADMIN_EMAIL and ADMIN_PASSWORD.')
  process.exit(1)
}

async function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, ...options }, (res) => {
      let data = ''
      res.on('data', (chunk) => (data += chunk))
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data,
        })
      })
    })

    req.on('error', (err) => reject(err))

    if (postData) {
      req.write(postData)
    }
    req.end()
  })
}

async function runTests() {
  console.log('===========================================================')
  console.log('   FOUR FRONT LAB — COMPREHENSIVE E2E VERIFICATION SUITE   ')
  console.log('===========================================================')
  let passed = 0
  let failed = 0

  function assert(condition, message) {
    if (condition) {
      console.log(`[PASS] ${message}`)
      passed++
    } else {
      console.error(`[FAIL] ${message}`)
      failed++
    }
  }

  try {
    // -------------------------------------------------------------
    // SECTION 1: PUBLIC PAGES & ASSETS
    // -------------------------------------------------------------
    console.log('\n--- Section 1: Public Routes & SEO Assets ---')

    // 1. Homepage
    const resHome = await request({

      path: '/',
      method: 'GET',
    })
    assert(resHome.statusCode === 200, 'Homepage status 200')
    assert(resHome.body.includes('FOUR FRONT LAB'), 'Homepage contains official brand name')

    for (const path of ['/business-website', '/website-redesign', '/ecommerce-development', '/saas-development', '/landing-page', '/website-care', '/workflow-automation', '/consultation']) {
      assert(resHome.body.includes('href="' + path + '"'), path + ' linked on homepage')
      const offer = await request({ path, method: 'GET' })
      assert(offer.statusCode === 200 && offer.body.includes('id="inquiry-message"'), path + ' inquiry form')
      if (path === '/consultation') assert(offer.body.includes('id="preferred-time"'), 'Consultation accepts a time')
    }
    const profile = await request({ path: '/four-front-lab.pdf', method: 'GET' })
    assert(profile.statusCode === 200 && profile.body.startsWith('%PDF'), 'Company profile available')

    // 2. Services Index
    const resServices = await request({

      path: '/services',
      method: 'GET',
    })
    assert(resServices.statusCode === 200, '/services status 200')

    const catalogPath = '/services/shopify-catalog-check'
    for (const page of [resHome, resServices]) {
      assert(page.body.includes('href="' + catalogPath + '"'), 'Variant Desk service is linked')
    }
    const catalog = await request({ path: catalogPath, method: 'GET' })
    assert(catalog.statusCode === 200 && catalog.body.includes('Sample report'), 'Catalog report is available')
    assert(catalog.body.includes('id="inquiry-message"'), 'Catalog inquiry form is available')
    const sample = await request({ path: '/variant-desk-sample.csv', method: 'GET' })
    assert(sample.statusCode === 200 && sample.body.includes('NV-XL'), 'Sample CSV is downloadable')

    // 3. Service Detail
    const resSrvDetail = await request({

      path: '/services/website-development',
      method: 'GET',
    })
    assert(resSrvDetail.statusCode === 200, '/services/website-development status 200')

    // 4. Portfolio Index
    const resPortfolio = await request({

      path: '/portfolio',
      method: 'GET',
    })
    assert(resPortfolio.statusCode === 200, '/portfolio status 200')

    for (const work of require('../prisma/live-projects.json')) {
      const detail = await request({ path: '/portfolio/' + work.slug, method: 'GET' })
      for (const page of [resHome, resPortfolio, detail]) {
        assert(page.body.includes('href="' + work.liveUrl + '"'), work.title + ' links to the live website')
      }
      const preview = await request({ path: work.coverImage, method: 'GET' })
      assert(preview.statusCode === 200, work.title + ' screenshot loads')
    }

    // 5. Portfolio Detail
    const resCaseStudy = await request({

      path: '/portfolio/aetheris-ai',
      method: 'GET',
    })
    assert(resCaseStudy.statusCode === 200, '/portfolio/aetheris-ai status 200')

    // 6. Contact Page
    const resContact = await request({

      path: '/contact',
      method: 'GET',
    })
    assert(resContact.statusCode === 200, '/contact status 200')

    // 7. Robots.txt & Sitemap.xml
    const resRobots = await request({

      path: '/robots.txt',
      method: 'GET',
    })
    assert(resRobots.statusCode === 200, '/robots.txt status 200')

    const resSitemap = await request({

      path: '/sitemap.xml',
      method: 'GET',
    })
    assert(resSitemap.statusCode === 200, '/sitemap.xml status 200')
    const sitemapPaths = [...resSitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
    assert(sitemapPaths.length > 0 && new Set(sitemapPaths).size === sitemapPaths.length, 'Sitemap lists unique routes')
    assert(sitemapPaths.includes(catalogPath), 'Catalog service appears in sitemap')
    for (const path of sitemapPaths) {
      const response = await request({ path, method: 'GET' })
      assert(response.statusCode === 200, 'Sitemap route resolves: ' + path)
    }
    assert(resServices.body.includes('href="/contact"'), 'Services navigation links to the contact page')

    // -------------------------------------------------------------
    // SECTION 2: SERVER-ENFORCED SECURITY ON UNAUTHENTICATED ADMIN
    // -------------------------------------------------------------
    console.log('\n--- Section 2: Server-Enforced Admin Route Protection ---')

    // 8. Unauthenticated /admin must redirect to /admin/login (status 307 or 302)
    const resAdminNoAuth = await request({

      path: '/admin',
      method: 'GET',
    })
    assert(
      resAdminNoAuth.statusCode === 307 || resAdminNoAuth.statusCode === 302,
      `Unauthenticated GET /admin redirected with status ${resAdminNoAuth.statusCode}`
    )
    assert(
      resAdminNoAuth.headers.location?.includes('/admin/login'),
      'Redirect location points to /admin/login'
    )

    // 9. Unauthenticated /admin/inquiries must redirect
    const resInquiriesNoAuth = await request({

      path: '/admin/inquiries',
      method: 'GET',
    })
    assert(
      resInquiriesNoAuth.statusCode === 307 || resInquiriesNoAuth.statusCode === 302,
      `Unauthenticated GET /admin/inquiries redirected with status ${resInquiriesNoAuth.statusCode}`
    )

    // 10. Unauthenticated API endpoints reject with 401
    const resApiInqNoAuth = await request({

      path: '/api/inquiries',
      method: 'GET',
    })
    assert(resApiInqNoAuth.statusCode === 401, 'Unauthenticated GET /api/inquiries rejected with 401')

    const resApiProjNoAuth = await request(
      {

        path: '/api/projects',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      JSON.stringify({ title: 'Hacker Project' })
    )
    assert(resApiProjNoAuth.statusCode === 401, 'Unauthenticated POST /api/projects rejected with 401')

    const resApiCatNoAuth = await request(
      {

        path: '/api/categories',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      JSON.stringify({ name: 'Hacker Cat' })
    )
    assert(resApiCatNoAuth.statusCode === 401, 'Unauthenticated POST /api/categories rejected with 401')

    // -------------------------------------------------------------
    // SECTION 3: INQUIRY FORM VALIDATION
    // -------------------------------------------------------------
    console.log('\n--- Section 3: Lead Ingestion & Input Validation ---')

    // 11. Reject missing fields
    const resInqEmpty = await request(
      {

        path: '/api/inquiries',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      JSON.stringify({ name: '', email: '', message: '' })
    )
    assert(resInqEmpty.statusCode === 400, 'Empty inquiry submission rejected with 400')

    // 12. Reject invalid email format
    const resInqBadEmail = await request(
      {

        path: '/api/inquiries',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      JSON.stringify({ name: 'Valid Name', email: 'invalid-email-string', message: 'Valid project message here' })
    )
    assert(resInqBadEmail.statusCode === 400, 'Invalid email format rejected with 400')

    // 13. Accept valid inquiry
    const validInquiry = JSON.stringify({
      name: 'Verification Executive',
      email: 'exec.verify@fourfrontlab.com',
      phone: '+14155559876',
      company: 'Quantum Dynamics Global',
      service: 'AI Solutions & Integrations',
      budget: '$50,000+',
      timeline: 'Immediate (< 2 weeks)',
      message: 'Automated test inquiry verifying complete CRM ingestion and data integrity.',
    })

    const resInquiry = await request(
      {

        path: '/api/inquiries',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(validInquiry),
        },
      },
      validInquiry
    )
    assert(resInquiry.statusCode === 201, 'Valid inquiry submitted with 201 Created')
    const inqData = JSON.parse(resInquiry.body)
    assert(inqData.success === true, 'Inquiry response success: true')
    const createdInquiryId = inqData.inquiry.id
    assert(Boolean(createdInquiryId), `Inquiry created with ID: ${createdInquiryId}`)

    // -------------------------------------------------------------
    // SECTION 4: AUTHENTICATION & SESSION HANDLING
    // -------------------------------------------------------------
    console.log('\n--- Section 4: Authentication & Session Verification ---')

    // 14. Invalid password rejected
    const badLoginPayload = JSON.stringify({
      email: adminEmail,
      password: 'wrongpassword999',
    })
    const resBadLogin = await request(
      {

        path: '/api/auth/login',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(badLoginPayload),
        },
      },
      badLoginPayload
    )
    assert(resBadLogin.statusCode === 401, 'Bad admin password rejected with 401')

    // 15. Valid login accepted with session cookie
    const loginPayload = JSON.stringify({
      email: adminEmail,
      password: adminPassword,
    })
    const resLogin = await request(
      {

        path: '/api/auth/login',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(loginPayload),
        },
      },
      loginPayload
    )
    assert(resLogin.statusCode === 200, 'Valid admin login returned 200 OK')
    const setCookieHeader = resLogin.headers['set-cookie']
    assert(Boolean(setCookieHeader && setCookieHeader.length > 0), 'Session cookie returned in Set-Cookie header')
    const cookieVal = setCookieHeader?.[0]?.split(';')[0]
    if (!cookieVal) throw new Error('Test administrator login did not return a session')

    const loginPage = await request({ path: '/admin/login', method: 'GET' })
    assert(!loginPage.body.includes(adminPassword), 'Login HTML omits administrator credentials')

    // 16. Verify /api/auth/me returns active admin
    const resMe = await request({

      path: '/api/auth/me',
      method: 'GET',
      headers: { Cookie: cookieVal },
    })
    assert(resMe.statusCode === 200, 'GET /api/auth/me returns 200 with valid session')
    const meData = JSON.parse(resMe.body)
    assert(meData.user?.email === adminEmail, 'Session belongs to the provisioned administrator')

    // 17. Authenticated GET /admin returns 200 OK
    const resAdminAuth = await request({

      path: '/admin',
      method: 'GET',
      headers: { Cookie: cookieVal },
    })
    assert(resAdminAuth.statusCode === 200, 'Authenticated GET /admin returns 200 OK')

    // -------------------------------------------------------------
    // SECTION 5: CRM PIPELINE & LEAD MANAGEMENT
    // -------------------------------------------------------------
    console.log('\n--- Section 5: CRM Operations & CSV Export ---')

    // 18. Authenticated inquiries listing contains our lead
    const resInquiriesList = await request({

      path: '/api/inquiries',
      method: 'GET',
      headers: { Cookie: cookieVal },
    })
    assert(resInquiriesList.statusCode === 200, 'GET /api/inquiries returns 200')
    const inquiriesList = JSON.parse(resInquiriesList.body)
    const leadFound = inquiriesList.some((i) => i.id === createdInquiryId)
    assert(leadFound, 'Newly submitted inquiry is present in CRM leads')

    // 19. PATCH update status and notes
    const patchPayload = JSON.stringify({
      status: 'qualified',
      notes: 'Qualified during automated verification run.',
    })
    const resPatch = await request(
      {

        path: `/api/inquiries/${createdInquiryId}`,
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(patchPayload),
          Cookie: cookieVal,
        },
      },
      patchPayload
    )
    assert(resPatch.statusCode === 200, 'PATCH /api/inquiries/:id updates status to qualified')

    // 20. CSV Export contains lead
    const resExport = await request({

      path: '/api/inquiries/export',
      method: 'GET',
      headers: { Cookie: cookieVal },
    })
    assert(resExport.statusCode === 200, 'GET /api/inquiries/export returns 200')
    assert(resExport.headers['content-type']?.includes('text/csv'), 'Export header is text/csv')
    assert(resExport.body.includes('Verification Executive'), 'Export CSV contains created lead name')

    // -------------------------------------------------------------
    // SECTION 6: CONFIGURABLE CATEGORIES & PORTFOLIO CMS
    // -------------------------------------------------------------
    console.log('\n--- Section 6: Configurable Categories & Project Management ---')

    // 21. Categories API listing
    const resCats = await request({

      path: '/api/categories',
      method: 'GET',
    })
    assert(resCats.statusCode === 200, 'GET /api/categories returns 200')
    const catsList = JSON.parse(resCats.body)
    assert(catsList.length >= 5, `Categories list has at least 5 categories (${catsList.length} found)`)

    // 22. Create new category
    const newCatPayload = JSON.stringify({
      name: 'Automated Cloud Systems',
      slug: 'automated-cloud-systems',
      description: 'Distributed microservices and edge architectures.',
    })
    const resNewCat = await request(
      {

        path: '/api/categories',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(newCatPayload),
          Cookie: cookieVal,
        },
      },
      newCatPayload
    )
    assert(
      resNewCat.statusCode === 201 || resNewCat.statusCode === 409,
      `POST /api/categories responded with ${resNewCat.statusCode}`
    )

    // 23. Create new project with draft (published: false)
    const draftProjPayload = JSON.stringify({
      title: 'Secret NextGen Engine (Draft)',
      client: 'Apex Syndicate',
      industry: 'Defense & Aerospace',
      overview: 'Unpublished confidential prototype awaiting formal client signoff.',
      categoryId: catsList[0].id,
      published: false,
      featured: false,
      order: 99,
    })
    const resDraftProj = await request(
      {

        path: '/api/projects',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(draftProjPayload),
          Cookie: cookieVal,
        },
      },
      draftProjPayload
    )
    assert(resDraftProj.statusCode === 201, 'POST /api/projects creates draft project (201)')
    const draftProjData = JSON.parse(resDraftProj.body)
    const draftId = draftProjData.project.id
    const draftSlug = draftProjData.project.slug

    // 24. Public GET /api/projects does NOT include draft
    const resPublicProj = await request({

      path: '/api/projects',
      method: 'GET',
    })
    const publicProjList = JSON.parse(resPublicProj.body)
    const draftFoundInPublic = publicProjList.some((p) => p.id === draftId)
    assert(!draftFoundInPublic, 'Draft project is NOT visible on public API')

    const publicAllProjects = await request({ path: '/api/projects?all=true', method: 'GET' })
    assert(publicAllProjects.statusCode === 401, 'The complete project list requires admin authentication')
    const publicDraft = await request({ path: '/portfolio/' + draftSlug, method: 'GET' })
    assert(publicDraft.statusCode === 404, 'The public portfolio omits draft detail pages')
    const adminDraft = await request({ path: '/portfolio/' + draftSlug, headers: { Cookie: cookieVal }, method: 'GET' })
    assert(adminDraft.statusCode === 200, 'Admins can preview draft projects')
    const sitemapWithDraft = await request({ path: '/sitemap.xml', method: 'GET' })
    assert(!sitemapWithDraft.body.includes('/portfolio/' + draftSlug), 'The sitemap omits draft projects')

    const postBody = JSON.stringify({ title: 'Draft editorial smoke test', content: 'Private draft test fixture.', published: false })
    const draftPostResponse = await request({
      path: '/api/posts', method: 'POST',
      headers: { Cookie: cookieVal, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(postBody) },
    }, postBody)
    assert(draftPostResponse.statusCode === 201, 'Admins can create a draft article')
    const { post } = JSON.parse(draftPostResponse.body)
    for (const [path, expected] of [
      ['/api/posts?all=true', 401],
      ['/api/posts/' + post.slug, 404],
      ['/insights/' + post.slug, 404],
    ]) {
      const response = await request({ path, method: 'GET' })
      assert(response.statusCode === expected, 'Unauthenticated draft check: ' + path)
    }
    const adminPost = await request({ path: '/api/posts/' + post.id, method: 'GET', headers: { Cookie: cookieVal } })
    assert(adminPost.statusCode === 200, 'Admins can read draft articles')
    await request({ path: '/api/posts/' + post.id, method: 'DELETE', headers: { Cookie: cookieVal } })

    // 25. Admin GET /api/projects?all=true DOES include draft
    const resAdminProj = await request({

      path: '/api/projects?all=true',
      method: 'GET',
      headers: { Cookie: cookieVal },
    })
    const adminProjList = JSON.parse(resAdminProj.body)
    const draftFoundInAdmin = adminProjList.some((p) => p.id === draftId)
    assert(draftFoundInAdmin, 'Draft project is visible to admin with ?all=true')

    // 26. Publish the project via PUT
    const publishPayload = JSON.stringify({ published: true, order: 10 })
    const resPublish = await request(
      {

        path: `/api/projects/${draftId}`,
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(publishPayload),
          Cookie: cookieVal,
        },
      },
      publishPayload
    )
    assert(resPublish.statusCode === 200, 'PUT /api/projects/:id successfully published project')

    // 27. Clean up test project via DELETE
    const resDelProj = await request({

      path: `/api/projects/${draftId}`,
      method: 'DELETE',
      headers: { Cookie: cookieVal },
    })
    assert(resDelProj.statusCode === 200, 'DELETE /api/projects/:id deleted test project')

    // -------------------------------------------------------------
    // SECTION 7: MEDIA UPLOAD SECURITY
    // -------------------------------------------------------------
    console.log('\n--- Section 7: Media Security & Safe Uploads ---')

    // 28. Multipart boundary test - reject dangerous executable
    const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW'
    const dangerousBody =
      `--${boundary}\r\n` +
      `Content-Disposition: form-data; name="file"; filename="exploit.exe"\r\n` +
      `Content-Type: application/x-msdownload\r\n\r\n` +
      `MZ-executable-bytes\r\n` +
      `--${boundary}--\r\n`

    const resDangerousUpload = await request(
      {

        path: '/api/media',
        method: 'POST',
        headers: {
          'Content-Type': `multipart/form-data; boundary=${boundary}`,
          'Content-Length': Buffer.byteLength(dangerousBody),
          Cookie: cookieVal,
        },
      },
      dangerousBody
    )
    assert(
      resDangerousUpload.statusCode === 400,
      'Dangerous file (.exe) rejected with 400 Bad Request'
    )

    // 29. Upload valid image asset
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2mQAAAAASUVORK5CYII=', 'base64')
    const validImageBody = Buffer.concat([
      Buffer.from('--' + boundary + '\r\nContent-Disposition: form-data; name="file"; filename="test-badge.png"\r\nContent-Type: image/png\r\n\r\n'),
      png,
      Buffer.from('\r\n--' + boundary + '--\r\n'),
    ])

    const resValidUpload = await request(
      {

        path: '/api/media',
        method: 'POST',
        headers: {
          'Content-Type': `multipart/form-data; boundary=${boundary}`,
          'Content-Length': Buffer.byteLength(validImageBody),
          Cookie: cookieVal,
        },
      },
      validImageBody
    )
    assert(resValidUpload.statusCode === 201, 'Valid PNG upload accepted with 201 Created')
    const mediaData = JSON.parse(resValidUpload.body)
    const uploadedAssetId = mediaData.asset?.id
    assert(Boolean(uploadedAssetId), `Uploaded media asset ID: ${uploadedAssetId}`)

    const fileResponse = await request({ path: mediaData.asset.fileUrl, method: 'GET' })
    assert(fileResponse.statusCode === 200 && fileResponse.headers['content-type'] === 'image/png', 'The uploaded asset can be served from the database')

    // 30. Clean up media asset via DELETE
    const resDelMedia = await request({

      path: `/api/media?id=${uploadedAssetId}`,
      method: 'DELETE',
      headers: { Cookie: cookieVal },
    })
    assert(resDelMedia.statusCode === 200, 'DELETE /api/media removes the stored asset')
    const deletedFile = await request({ path: mediaData.asset.fileUrl, method: 'GET' })
    assert(deletedFile.statusCode === 404, 'Deleted asset is no longer available')

    // -------------------------------------------------------------
    // SECTION 8: GLOBAL SETTINGS & WHATSAPP CONFIGURATION
    // -------------------------------------------------------------
    console.log('\n--- Section 8: Site Settings & WhatsApp Synchronization ---')

    // 31. GET /api/settings
    const resGetSettings = await request({

      path: '/api/settings',
      method: 'GET',
    })
    assert(resGetSettings.statusCode === 200, 'GET /api/settings returns 200')
    const currentSettings = JSON.parse(resGetSettings.body)
    assert(Boolean(currentSettings.whatsapp_number), 'WhatsApp number present in settings')

    // 32. Update WhatsApp number via POST
    const newSettingsPayload = JSON.stringify({
      whatsapp_number: '+1 (800) 436-8736',
      whatsapp_raw: '+18004368736',
      contact_email: 'contact@fourfrontlab.com',
    })
    const resUpdateSettings = await request(
      {

        path: '/api/settings',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(newSettingsPayload),
          Cookie: cookieVal,
        },
      },
      newSettingsPayload
    )
    assert(resUpdateSettings.statusCode === 200, 'POST /api/settings updates settings successfully')

    // -------------------------------------------------------------
    // SECTION 9: LOGOUT & TERMINATION
    // -------------------------------------------------------------
    console.log('\n--- Section 9: Session Termination ---')

    // 33. POST /api/auth/logout clears session
    const resLogout = await request({

      path: '/api/auth/logout',
      method: 'POST',
      headers: { Cookie: cookieVal },
    })
    assert(resLogout.statusCode === 200, 'POST /api/auth/logout returns 200')

    // 34. Check /api/auth/me without cookie is unauthorized
    const resPostLogoutMe = await request({

      path: '/api/auth/me',
      method: 'GET',
    })
    assert(resPostLogoutMe.statusCode === 401, 'Subsequent request without session is 401 Unauthorized')

    console.log(`\n===========================================================`)
    console.log(`VERIFICATION SUMMARY: ${passed} PASSED, ${failed} FAILED`)
    console.log(`===========================================================`)

    if (failed > 0) {
      process.exit(1)
    } else {
      process.exit(0)
    }
  } catch (err) {
    console.error('Fatal test execution error:', err)
    process.exit(1)
  }
}

runTests()
