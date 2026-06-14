<template>
  <v-app>
    <v-main>
      <!-- CV page based on provided resume and assignment requirements -->
      <v-container class="py-8" max-width="1100">
        <v-card class="pa-6 mb-6" elevation="4" rounded="lg">
          <v-row justify="center" class="ga-6">
            <v-col cols="12" md="4" class="text-center">
              <v-avatar size="180" class="mb-4">
                <v-img
                  src="https://avatars.githubusercontent.com/u/114393211?v=4"
                  alt="Personal profile image of Dewa Surya Ariesta"
                  cover
                />
              </v-avatar>
              <div class="text-subtitle-1">Dewa Surya Ariesta</div>
              <div class="text-body-2 text-medium-emphasis">
                Full Stack Web Developer
              </div>
            </v-col>

            <v-col cols="12" md="8">
                <h1 class="text-h4 font-weight-bold mb-3">Curriculum Vitae</h1>
                <h2 class="text-h6 mb-3">About Me</h2>
                <p class="mb-3">
                  I am <strong>Dewa Surya Ariesta</strong>, a
                  <em>full-stack software engineer</em>
                  with hands-on experience across Go, Rust, Node.js, PHP, and
                  Python. I build scalable systems, optimize
                  performance-critical services, and design maintainable backend
                  architectures for real business needs.
                </p>
                <p class="mb-3">
                  I currently contribute to cloud-based bioinformatics
                  initiatives for healthcare use cases. My work includes
                  event-driven processing, system observability, secure data
                  handling, and web application development with Nuxt.js and
                  modern frontend frameworks. I enjoy turning complex
                  requirements into reliable products.
                </p>

                <div class="d-flex flex-wrap ga-2 mt-4">
                  <v-btn
                    color="primary"
                    href="https://www.linkedin.com/in/dewa-surya"
                    target="_blank"
                  >
                    LinkedIn
                  </v-btn>
                  <v-btn
                    color="secondary"
                    href="https://github.com/DewaSRY"
                    target="_blank"
                  >
                    GitHub
                  </v-btn>
                  <v-btn variant="outlined" href="mailto:sdewa6645@gmail.com">
                    Email
                  </v-btn>
                  <v-btn variant="tonal" href="#experience">
                    Jump to Experience
                  </v-btn>
                </div>
            </v-col>
          </v-row>
        </v-card>

        <v-row class="mb-6" id="gallery">
          <v-col cols="12">
            <h2 class="text-h5 mb-4">Photo Gallery</h2>
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              height="220"
              cover
              rounded="lg"
              src="https://avatars.githubusercontent.com/u/114393211?v=4"
              alt="Personal profile photo"
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              height="220"
              cover
              rounded="lg"
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
              alt="Software engineering workspace"
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              height="220"
              cover
              rounded="lg"
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop"
              alt="Coding and development setup"
            />
          </v-col>
        </v-row>

        <v-row class="mb-6" id="experience">
          <v-col cols="12" md="6">
            <v-card class="pa-4 h-100" elevation="2">
              <h2 class="text-h5 mb-3">Career Highlights</h2>
              <ul class="pl-6">
                <li>
                  Improved system observability using structured audit trails
                  and AWS CloudWatch.
                </li>
                <li>
                  Built resilient large-file workflows with AWS Lambda and
                  Amazon S3.
                </li>
                <li>
                  Led backend migration from Hyper-Express to Fastify with
                  layered architecture.
                </li>
                <li>
                  Delivered a Rust service optimization that reduced loading
                  time dramatically.
                </li>
              </ul>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="pa-4 h-100" elevation="2">
              <h2 class="text-h5 mb-3">Soft Skills</h2>
              <ol class="pl-6">
                <li>Effective communication</li>
                <li>Problem-solving and adaptability</li>
                <li>Team collaboration and ownership</li>
                <li>Time management and continuous learning</li>
              </ol>
            </v-card>
          </v-col>
        </v-row>

        <v-row class="mb-6">
          <v-col cols="12" md="6">
            <v-card elevation="2" class="pa-4 h-100">
              <h2 class="text-h5 mb-3">Experience Table</h2>
              <v-table density="comfortable">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Period</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Xapiens Teknologi Indonesia</td>
                    <td>Mid Full Stack Developer</td>
                    <td>2026 - Present</td>
                  </tr>
                  <tr>
                    <td>PT Clean Medic Indus</td>
                    <td>Mid Full Stack Developer</td>
                    <td>2025 - 2026</td>
                  </tr>
                  <tr>
                    <td>PT Mitra Mandiri Informatika</td>
                    <td>Full Stack Developer</td>
                    <td>2024 - 2025</td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card elevation="2" class="pa-4 h-100">
              <h2 class="text-h5 mb-3">Technology Table</h2>
              <v-table density="comfortable">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Tools</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Frontend</td>
                    <td>Nuxt.js, Next.js, Angular, Vue.js</td>
                  </tr>
                  <tr>
                    <td>Backend</td>
                    <td>Go, Rust, Node.js, Python, PHP</td>
                  </tr>
                  <tr>
                    <td>Cloud and Infra</td>
                    <td>AWS, Docker, Kubernetes, RabbitMQ</td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>
