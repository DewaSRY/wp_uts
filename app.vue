<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'

const theme = useTheme()

const isDark = computed(() => theme.global.name.value === 'dark')

function toggleTheme() {
  theme.global.name.value = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <v-app>
    <v-main>
      <!-- CV page based on provided resume and assignment requirements -->
      <v-container class="py-8" max-width="1100">
        <div class="d-flex justify-end mb-4">
          <v-btn
            :prepend-icon="isDark ? 'mdi-white-balance-sunny' : 'mdi-moon-waning-crescent'"
            variant="tonal"
            color="primary"
            class="micro-btn"
            @click="toggleTheme"
          >
            {{ isDark ? 'Light mode' : 'Dark mode' }}
          </v-btn>
        </div>

        <v-card class="pa-6 mb-6 init-reveal micro-card" elevation="4" rounded="lg">
          <v-row justify="center" class="ga-6">
            <v-col cols="12" md="4" class="text-center">
              <v-avatar size="180" class="mb-4 floating-avatar">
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
                    class="micro-btn"
                  >
                    LinkedIn
                  </v-btn>
                  <v-btn
                    color="secondary"
                    href="https://github.com/DewaSRY"
                    target="_blank"
                    class="micro-btn"
                  >
                    GitHub
                  </v-btn>
                  <v-btn variant="outlined" href="mailto:sdewa6645@gmail.com" class="micro-btn">
                    Email
                  </v-btn>
                  <v-btn variant="tonal" href="#experience" class="micro-btn">
                    Jump to Experience
                  </v-btn>
                </div>
            </v-col>
          </v-row>
        </v-card>

        <v-row class="mb-6 init-reveal delay-1" id="gallery">
          <v-col cols="12">
            <h2 class="text-h5 mb-4">Photo Gallery</h2>
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              class="micro-image"
              height="220"
              cover
              rounded="lg"
              src="https://avatars.githubusercontent.com/u/114393211?v=4"
              alt="Personal profile photo"
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              class="micro-image"
              height="220"
              cover
              rounded="lg"
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
              alt="Software engineering workspace"
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              class="micro-image"
              height="220"
              cover
              rounded="lg"
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop"
              alt="Coding and development setup"
            />
          </v-col>
        </v-row>

        <v-row class="mb-6 init-reveal delay-2" id="experience">
          <v-col cols="12" md="6">
            <v-card class="pa-4 h-100 micro-card" elevation="2">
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
            <v-card class="pa-4 h-100 micro-card" elevation="2">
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

        <v-row class="mb-6 init-reveal delay-3">
          <v-col cols="12" md="6">
            <v-card elevation="2" class="pa-4 h-100 micro-card">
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
            <v-card elevation="2" class="pa-4 h-100 micro-card">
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

<style scoped>
.init-reveal {
  animation: reveal-up 0.7s ease both;
}

.delay-1 {
  animation-delay: 0.1s;
}

.delay-2 {
  animation-delay: 0.2s;
}

.delay-3 {
  animation-delay: 0.3s;
}

.micro-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.micro-card:hover {
  transform: translateY(-4px);
}

.micro-btn {
  transition: transform 0.18s ease;
}

.micro-btn:hover {
  transform: translateY(-2px);
}

.micro-image {
  transition: transform 0.25s ease, filter 0.25s ease;
}

.micro-image:hover {
  transform: scale(1.02);
  filter: saturate(1.1);
}

.floating-avatar {
  animation: float-soft 3.6s ease-in-out infinite;
}

@keyframes reveal-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float-soft {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .init-reveal,
  .floating-avatar {
    animation: none;
  }

  .micro-card,
  .micro-btn,
  .micro-image {
    transition: none;
  }
}
</style>
