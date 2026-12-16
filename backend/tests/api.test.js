// Standalone Automated API Test Suite
import http from 'http';
import { randomBytes } from 'crypto';
import { hashAdminPassword, verifyAdminPasswordHash } from '../middleware/adminAuth.js';
import { escapeHtml } from '../controllers/contactController.js';

process.env.NODE_ENV = 'test';
process.env.ADMIN_PASSWORD = randomBytes(24).toString('base64url');
process.env.ADMIN_SESSION_SECRET = randomBytes(32).toString('hex');
process.env.GEMINI_API_KEY = '';
process.env.OPENAI_API_KEY = '';
const { default: app } = await import('../server.js');

const PORT = 5099;
let server;

const makeRequest = (options, postData = null) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, headers: res.headers, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, headers: res.headers, raw: body });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
};

const runTests = async () => {
  console.log('\n\x1b[36m=======================================================');
  console.log('🧪 RUNNING COMPREHENSIVE PORTFOLIO API TEST SUITE');
  console.log('=======================================================\x1b[0m\n');

  let passed = 0;
  let failed = 0;

  const test = async (name, fn) => {
    try {
      await fn();
      console.log(`\x1b[32m✔ PASS:\x1b[0m ${name}`);
      passed++;
    } catch (error) {
      console.error(`\x1b[31m✖ FAIL:\x1b[0m ${name}`);
      console.error(`   Error: ${error.message}`);
      failed++;
    }
  };

  // Start test server
  server = app.listen(PORT);

  try {
    await test('Admin passwords are stored as salted hashes and verify correctly', async () => {
      const password = 'private-admin-password-123';
      const firstHash = await hashAdminPassword(password);
      const secondHash = await hashAdminPassword(password);
      if (firstHash === secondHash || firstHash.includes(password)) {
        throw new Error('Expected different salted hashes without plaintext password');
      }
      if (!await verifyAdminPasswordHash(password, firstHash)) {
        throw new Error('Expected the original password to verify');
      }
      if (await verifyAdminPasswordHash('incorrect-password', firstHash)) {
        throw new Error('Incorrect password should not verify');
      }
    });

    await test('Contact email HTML escapes user-controlled markup', async () => {
      const escaped = escapeHtml(`<img src=x onerror="alert('x')">&`);
      if (escaped !== '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;') {
        throw new Error(`Expected escaped markup, got ${escaped}`);
      }
    });

    // 1. Health Endpoint Test
    await test('GET /api/health returns 200 and online status', async () => {
      const res = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: '/api/health',
        method: 'GET',
      });
      if (res.status !== 200 || res.data.status !== 'online') {
        throw new Error(`Expected 200 online, got ${res.status}`);
      }
    });

    // 2. Profile API Test
    await test('GET /api/profile returns developer details (Musawir)', async () => {
      const res = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: '/api/profile',
        method: 'GET',
      });
      if (res.status !== 200 || !res.data.data.name) {
        throw new Error(`Expected profile with name, got ${JSON.stringify(res.data)}`);
      }
    });

    // 3. Skills API Test
    await test('GET /api/skills returns fullstack & agentic skills', async () => {
      const res = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: '/api/skills',
        method: 'GET',
      });
      if (res.status !== 200 || !Array.isArray(res.data.data) || res.data.data.length === 0) {
        throw new Error(`Expected non-empty skills array, got status ${res.status}`);
      }
    });

    // 4. Projects API Test
    await test('GET /api/projects returns projects array', async () => {
      const res = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: '/api/projects',
        method: 'GET',
      });
      if (res.status !== 200 || !Array.isArray(res.data.data)) {
        throw new Error(`Expected projects list, got status ${res.status}`);
      }
    });

    await test('Full Stack projects also appear in Frontend and Backend filters', async () => {
      const [frontendRes, backendRes, fullStackRes] = await Promise.all(
        ['Frontend', 'Backend', 'Full Stack'].map((category) => makeRequest({
          hostname: 'localhost',
          port: PORT,
          path: `/api/projects?category=${encodeURIComponent(category)}`,
          method: 'GET',
        }))
      );

      const frontendTitles = frontendRes.data.data.map((project) => project.title);
      const backendTitles = backendRes.data.data.map((project) => project.title);
      const fullStackTitles = fullStackRes.data.data.map((project) => project.title);
      if (
        frontendRes.status !== 200 ||
        backendRes.status !== 200 ||
        fullStackRes.status !== 200 ||
        frontendTitles.length !== 3 ||
        backendTitles.length !== 2 ||
        fullStackTitles.length !== 2 ||
        !fullStackTitles.every((title) => frontendTitles.includes(title) && backendTitles.includes(title))
      ) {
        throw new Error('Expected Full Stack projects to appear in both Frontend and Backend filters.');
      }
    });

    // 5. Public Visitor Blocked from Creating Project
    await test('POST /api/projects rejects unauthenticated visitors (401)', async () => {
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/projects',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { title: 'Visitor Hack', description: 'Should not succeed' }
      );
      if (res.status !== 401 || res.data.success !== false) {
        throw new Error(`Expected 401 unauthorized, got ${res.status}: ${JSON.stringify(res.data)}`);
      }
    });

    await test('GET /api/contact does not expose messages to public visitors', async () => {
      const res = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: '/api/contact',
        method: 'GET',
      });
      if (res.status !== 401 || res.data.success !== false) {
        throw new Error(`Expected 401 for public contact-message listing, got ${res.status}`);
      }
    });

    await test('POST /api/skills rejects unauthenticated skill creation', async () => {
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/skills',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { name: 'Unauthorized Skill', category: 'Backend' }
      );
      if (res.status !== 401 || res.data.success !== false) {
        throw new Error(`Expected 401 for public skill creation, got ${res.status}`);
      }
    });

    // 5b. Missing or weak admin configuration must fail closed
    await test('Admin login and project creation require configured credentials and session secret (503)', async () => {
      const configuredPassword = process.env.ADMIN_PASSWORD;
      const configuredSecret = process.env.ADMIN_SESSION_SECRET;

      try {
        delete process.env.ADMIN_PASSWORD;
        delete process.env.ADMIN_SESSION_SECRET;

        const missingConfigRes = await makeRequest(
          {
            hostname: 'localhost',
            port: PORT,
            path: '/api/admin/login',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          },
          { password: configuredPassword }
        );
        if (missingConfigRes.status !== 503) {
          throw new Error(`Expected 503 for missing admin configuration, got ${missingConfigRes.status}`);
        }

        process.env.ADMIN_PASSWORD = 'short';
        process.env.ADMIN_SESSION_SECRET = configuredSecret;
        const weakPasswordRes = await makeRequest(
          {
            hostname: 'localhost',
            port: PORT,
            path: '/api/admin/login',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          },
          { password: 'short' }
        );
        if (
          weakPasswordRes.status !== 503 ||
          !weakPasswordRes.data.message.includes('at least 12 characters')
        ) {
          throw new Error(`Expected 503 for a weak admin password, got ${weakPasswordRes.status}`);
        }

        delete process.env.ADMIN_SESSION_SECRET;
        const createRes = await makeRequest(
          {
            hostname: 'localhost',
            port: PORT,
            path: '/api/projects',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          },
          { title: 'Unconfigured Admin Test', description: 'Should not succeed' }
        );
        if (createRes.status !== 503) {
          throw new Error(`Expected 503 for missing session secret, got ${createRes.status}`);
        }
      } finally {
        process.env.ADMIN_PASSWORD = configuredPassword;
        process.env.ADMIN_SESSION_SECRET = configuredSecret;
      }
    });

    // 5c. Admin Login + Create Project API Test
    const adminPassword = process.env.ADMIN_PASSWORD;
    await test('Admin login issues expiring token; token permits project creation', async () => {
      const loginRes = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/admin/login',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { password: adminPassword }
      );
      if (loginRes.status !== 200 || !loginRes.data.success || !loginRes.data.token) {
        throw new Error(`Expected 200 admin login with token, got ${loginRes.status}`);
      }

      const contactsRes = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: '/api/contact',
        method: 'GET',
        headers: { Authorization: `Bearer ${loginRes.data.token}` },
      });
      if (contactsRes.status !== 200 || !contactsRes.data.success) {
        throw new Error(`Expected authenticated admin access to contact messages, got ${contactsRes.status}`);
      }

      const invalidSkillRes = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/skills',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${loginRes.data.token}`,
          },
        },
        { name: 'Invalid Skill', category: 'Backend', proficiency: 101 }
      );
      if (invalidSkillRes.status !== 400) {
        throw new Error(`Expected invalid skill proficiency to return 400, got ${invalidSkillRes.status}`);
      }

      const invalidLoginRes = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/admin/login',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { password: 'wrong-password-for-admin' }
      );
      if (invalidLoginRes.status !== 401) {
        throw new Error(`Expected 401 for incorrect admin password, got ${invalidLoginRes.status}`);
      }

      const removedCategoryRes = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/projects',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${loginRes.data.token}`,
          },
        },
        { title: 'Removed Category Test', description: 'Should not succeed', category: 'Database & SQL' }
      );
      if (removedCategoryRes.status !== 400) {
        throw new Error(`Expected 400 for removed Database & SQL category, got ${removedCategoryRes.status}`);
      }

      const newProj = {
        title: 'Automated Test Pipeline Project',
        description: 'End-to-end integration test project for API verification.',
        category: 'Full Stack',
        tags: ['React', 'Node.js', 'Express', 'MongoDB'],
        metrics: '100% Test Coverage',
      };
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/projects',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${loginRes.data.token}`,
          },
        },
        newProj
      );
      if (res.status !== 201 || !res.data.success) {
        throw new Error(`Expected 201 created, got ${res.status}: ${JSON.stringify(res.data)}`);
      }
    });

    await test('Admin login password is never used as a project-write token', async () => {
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/projects',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminPassword}`,
          },
        },
        { title: 'Password As Token Test', description: 'Should not succeed' }
      );
      if (res.status !== 401) {
        throw new Error(`Expected 401 for a raw password, got ${res.status}`);
      }
    });

    // 6. Contact Submission API Test
    await test('POST /api/contact validates and accepts contact message', async () => {
      const messageData = {
        name: 'Tech Recruiter / Client',
        email: 'recruiter@techventures.io',
        subject: 'Full Stack & AI Engineer Opportunity',
        message: 'Hello Musawir, we reviewed your portfolio and would love to interview you for a Senior Full Stack & AI role!',
        service: 'Full Stack Development',
      };
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/contact',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        messageData
      );
      if (res.status !== 201 || !res.data.success) {
        throw new Error(`Expected 201 created contact, got ${res.status}: ${JSON.stringify(res.data)}`);
      }
      if (res.data.emailSent !== false || !res.data.message.includes('automatic email delivery is unavailable')) {
        throw new Error('Expected the API to clearly report when automatic email delivery is unavailable.');
      }
    });

    // 7. Contact Validation Test
    await test('POST /api/contact rejects invalid submissions (missing fields)', async () => {
      const invalidData = { name: 'Anonymous' };
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/contact',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        invalidData
      );
      if (res.status !== 400 || res.data.success !== false) {
        throw new Error(`Expected 400 validation error, got status ${res.status}`);
      }
    });

    await test('POST /api/contact rejects header injection and oversized fields', async () => {
      const invalidSubmissions = [
        {
          name: 'Client',
          email: 'client@example.com',
          subject: 'Hello\r\nBcc: attacker@example.com',
          message: 'This message has enough characters to pass.',
        },
        {
          name: 'Client',
          email: 'client@example.com',
          subject: 'A'.repeat(201),
          message: 'This message has enough characters to pass.',
        },
      ];

      for (const data of invalidSubmissions) {
        const res = await makeRequest(
          {
            hostname: 'localhost',
            port: PORT,
            path: '/api/contact',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          },
          data
        );
        if (res.status !== 400 || res.data.success !== false) {
          throw new Error(`Expected invalid contact data to return 400, got ${res.status}`);
        }
      }
    });

    await test('GET /api/projects treats regex operators as literal search text', async () => {
      const res = await makeRequest({
        hostname: 'localhost',
        port: PORT,
        path: `/api/projects?search=${encodeURIComponent('.*')}`,
        method: 'GET',
      });
      if (res.status !== 200 || res.data.count !== 0) {
        throw new Error(`Expected literal regex search to match no projects, got ${JSON.stringify(res.data)}`);
      }
    });

    // 8. Agentic AI Assistant Test
    await test('POST /api/agent/chat provides autonomous response for Agentic AI queries', async () => {
      const chatQuery = {
        message: 'Tell me about your Agentic AI skills and autonomous agent projects.',
      };
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/agent/chat',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        chatQuery
      );
      if (
        res.status !== 200 ||
        !res.data.reply?.includes('Currently Learning') ||
        !res.data.reply.includes('Autonomous Agent Workflows') ||
        res.data.reply.includes('Weather Now') ||
        !res.data.thoughtProcess
      ) {
        throw new Error(`Expected agent reply and reasoning, got ${JSON.stringify(res.data)}`);
      }
    });

    await test('POST /api/agent/chat answers project language questions from verified project data', async () => {
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/agent/chat',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { message: 'What programming languages and backend does AuthApp use?' }
      );
      const reply = res.data.reply || '';
      if (
        res.status !== 200 ||
        !reply.includes('JavaScript') ||
        !reply.includes('Node.js/Express') ||
        !reply.includes('MongoDB')
      ) {
        throw new Error(`Expected grounded AuthApp stack details, got ${JSON.stringify(res.data)}`);
      }
    });

    await test('POST /api/agent/chat includes projects recently added by an admin', async () => {
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/agent/chat',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { message: 'What stack does Automated Test Pipeline Project use?' }
      );
      const reply = res.data.reply || '';
      if (
        res.status !== 200 ||
        !reply.includes('Automated Test Pipeline Project') ||
        !reply.includes('React, Node.js, Express, MongoDB')
      ) {
        throw new Error(`Expected current admin-added project data, got ${JSON.stringify(res.data)}`);
      }
    });

    await test('POST /api/agent/chat does not fabricate answers when no provider can answer', async () => {
      const query = 'How do tides work on distant planets?';
      const res = await makeRequest(
        {
          hostname: 'localhost',
          port: PORT,
          path: '/api/agent/chat',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        { message: query }
      );
      const reply = res.data.reply || '';
      if (
        res.status !== 200 ||
        res.data.source !== 'knowledge_limited' ||
        !reply.includes('live AI provider') ||
        reply.includes(query)
      ) {
        throw new Error(`Expected an explicit provider limitation, got ${JSON.stringify(res.data)}`);
      }
    });

    await test('POST /api/agent/chat matches local answers to the question intent', async () => {
      const cases = [
        { message: 'What is HTML?', expected: 'HyperText Markup Language', unexpected: 'Flexbox' },
        { message: 'What is RAG?', expected: 'Retrieval-Augmented Generation', unexpected: 'Agentic AI' },
        { message: 'Explain Tailwind CSS', expected: 'Tailwind CSS', unexpected: 'Flexbox' },
        { message: 'What is the weather in Lahore today?', expected: 'live AI provider', unexpected: 'Weather Now' },
        { message: 'How do I fix an AuthApp error?', expected: 'live AI provider', unexpected: 'authentication and profile management' },
        { message: 'What is the AuthApp GitHub repository?', expected: 'github.com/MusawirRehman/AuthApp', unexpected: '6-digit email OTP' },
      ];

      for (const testCase of cases) {
        const res = await makeRequest(
          {
            hostname: 'localhost',
            port: PORT,
            path: '/api/agent/chat',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          },
          { message: testCase.message }
        );
        const reply = res.data.reply || '';
        if (res.status !== 200 || !reply.includes(testCase.expected) || reply.includes(testCase.unexpected)) {
          throw new Error(`Unexpected answer for "${testCase.message}": ${JSON.stringify(res.data)}`);
        }
      }
    });

    console.log('\n\x1b[36m=======================================================');
    console.log(`📊 TEST RESULTS: ${passed} Passed, ${failed} Failed`);
    console.log('=======================================================\x1b[0m\n');

    server.close();
    process.exit(failed > 0 ? 1 : 0);
  } catch (err) {
    console.error('Fatal test runner error:', err);
    if (server) server.close();
    process.exit(1);
  }
};

runTests();
