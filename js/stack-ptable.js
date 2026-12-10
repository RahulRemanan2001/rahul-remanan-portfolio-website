/**
 * The Periodic Table of My Stack
 * Adapted for Rahul T Remanan — AWS DevOps Engineer & Python Developer
 * Palette: Website Light & Crimson Red + Dark Slate Theme
 */

(function () {
  'use strict';

  const stackGroups = [
    {
      name: "Cloud (AWS)",
      color: "#e90419",
      elements: [
        {
          n: "01",
          sym: "Aw",
          name: "AWS Cloud",
          group: "Cloud (AWS)",
          color: "#e90419",
          kw: "aws|vpc|ec2|s3|iam",
          uses: [
            {
              title: "Core AWS Cloud Networking & Infrastructure",
              when: "AWS Infrastructure",
              lines: [
                "Built AWS VPC networking with public and private subnets, an internet gateway, and route tables",
                "Provisioned EC2 compute instances, S3 storage buckets, and least-privilege IAM roles",
                "Configured RDS relational databases and CloudWatch telemetry monitoring"
              ]
            }
          ]
        },
        {
          n: "02",
          sym: "Ec",
          name: "ECS & ECR",
          group: "Cloud (AWS)",
          color: "#e90419",
          kw: "ecs|fargate|ecr",
          uses: [
            {
              title: "Container Hosting & Private Registry on AWS",
              when: "Docker / AWS CLI",
              lines: [
                "Pushed tagged Docker images to Amazon ECR for versioned storage, authenticating with AWS CLI credentials",
                "Deployed serverless container workloads using AWS ECS Fargate task definitions"
              ]
            }
          ]
        },
        {
          n: "03",
          sym: "Rd",
          name: "Amazon RDS",
          group: "Cloud (AWS)",
          color: "#e90419",
          kw: "rds|database|aws",
          uses: [
            {
              title: "Managed Relational Cloud Databases",
              when: "AWS Cloud",
              lines: [
                "Configured managed RDS database instances inside private VPC subnets with security group isolation",
                "Managed automated snapshots, connection security, and MySQL database integration"
              ]
            }
          ]
        },
        {
          n: "04",
          sym: "Cw",
          name: "CloudWatch",
          group: "Cloud (AWS)",
          color: "#e90419",
          kw: "cloudwatch|logs|alarms",
          uses: [
            {
              title: "AWS CloudWatch Metrics, Logs & Alarms",
              when: "Cloud Monitoring",
              lines: [
                "Configured CloudWatch log groups and metric dashboards for EC2, ECS, and application health",
                "Set up threshold alarms for CPU, memory, and pipeline execution alerts"
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Containers & IaC",
      color: "#b30010",
      elements: [
        {
          n: "05",
          sym: "Dk",
          name: "Docker",
          group: "Containers & IaC",
          color: "#b30010",
          kw: "docker|containers",
          uses: [
            {
              title: "Application Containerization & Image Builds",
              when: "DevOps Pipeline",
              lines: [
                "Containerized Python and web applications using clean multi-stage Dockerfiles",
                "Automated Docker image building and tagging workflows pushed directly to Amazon ECR"
              ]
            }
          ]
        },
        {
          n: "06",
          sym: "K8",
          name: "Kubernetes",
          group: "Containers & IaC",
          color: "#b30010",
          kw: "kubernetes|minikube|k8s",
          uses: [
            {
              title: "Container Orchestration & Minikube Clusters",
              when: "AWS DevOps Program",
              lines: [
                "Managed Kubernetes Deployments, Pods, Services, and ConfigMaps in Minikube & cluster environments",
                "Configured rolling updates, readiness probes, and declarative YAML manifests"
              ]
            }
          ]
        },
        {
          n: "07",
          sym: "Tf",
          name: "Terraform",
          group: "Containers & IaC",
          color: "#b30010",
          kw: "terraform|hcl|iac",
          uses: [
            {
              title: "AWS Infrastructure Provisioning with Terraform",
              when: "Infrastructure as Code",
              lines: [
                "Built AWS VPC networking with public and private subnets, an internet gateway, and route tables using Terraform",
                "Defined Terraform outputs to expose key resource details for modular reuse",
                "Configured remote state to keep infrastructure state consistent and safely stored"
              ]
            }
          ]
        },
        {
          n: "08",
          sym: "An",
          name: "Ansible",
          group: "Containers & IaC",
          color: "#b30010",
          kw: "ansible|playbooks",
          uses: [
            {
              title: "Configuration Management & Server Automation",
              when: "Automation",
              lines: [
                "Authored idempotent YAML playbooks to install dependencies, configure services, and deploy applications",
                "Standardized server configuration across Linux nodes with repeatable automation"
              ]
            }
          ]
        }
      ]
    },
    {
      name: "CI/CD & Automation",
      color: "#0f172a",
      elements: [
        {
          n: "09",
          sym: "Jk",
          name: "Jenkins",
          group: "CI/CD & Automation",
          color: "#0f172a",
          kw: "jenkins|pipeline|ecr",
          uses: [
            {
              title: "Docker, Jenkins and Amazon ECR Deployment",
              when: "CI/CD Automation",
              lines: [
                "Built a Jenkins workflow to automate building and testing Python application Docker images",
                "Integrated AWS CLI credential authentication to push versioned images to Amazon ECR"
              ]
            }
          ]
        },
        {
          n: "10",
          sym: "Gh",
          name: "GitHub Actions",
          group: "CI/CD & Automation",
          color: "#0f172a",
          kw: "github-actions|workflows",
          uses: [
            {
              title: "Automated Repository CI/CD Workflows",
              when: "CI/CD",
              lines: [
                "Built event-driven GitHub Actions workflows for automated testing, linting, and builds",
                "Configured secure secrets and automated artifact/container deployment triggers"
              ]
            }
          ]
        },
        {
          n: "11",
          sym: "Sh",
          name: "Shell Scripting",
          group: "CI/CD & Automation",
          color: "#0f172a",
          kw: "bash|shell|scripting",
          uses: [
            {
              title: "Linux Shell Automation & Diagnostics",
              when: "Operations",
              lines: [
                "Wrote Shell scripts to automate system checks, service restarts, log parsing, and backups",
                "Streamlined routine Linux administrative and CI/CD pipeline helper tasks"
              ]
            }
          ]
        },
        {
          n: "12",
          sym: "Gt",
          name: "Git & GitHub",
          group: "CI/CD & Automation",
          color: "#0f172a",
          kw: "git|github|vcs",
          uses: [
            {
              title: "Version Control & Collaborative Engineering",
              when: "All Projects",
              lines: [
                "Managed branching strategies, pull requests, and clean commit histories across client and DevOps repos",
                "Maintained infrastructure and full-stack source code on github.com/RahulRemanan2001"
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Programming",
      color: "#c40010",
      elements: [
        {
          n: "13",
          sym: "Py",
          name: "Python",
          group: "Programming",
          color: "#c40010",
          kw: "python|lambda|automation",
          uses: [
            {
              title: "Cloud Automation & Serverless Backend",
              when: "AWS Lambda & DevOps",
              lines: [
                "Implemented serverless CRUD operations using Python 3.12 and AWS Lambda integrated with DynamoDB",
                "Containerized Python applications with Docker and automated CI/CD workflows"
              ]
            }
          ]
        }
      ]
    },
    {
      name: "OS, DB & Platforms",
      color: "#334155",
      elements: [
        {
          n: "14",
          sym: "Lx",
          name: "Linux (Ubuntu)",
          group: "OS, DB & Platforms",
          color: "#334155",
          kw: "linux|ubuntu|windows",
          uses: [
            {
              title: "Linux & Systems Administration",
              when: "Cokonet Academy & Cloud",
              lines: [
                "Administered Ubuntu Linux servers and systems, managing user accounts and access permissions",
                "Configured server services, network troubleshooting, and shell-based system checks"
              ]
            }
          ]
        },
        {
          n: "15",
          sym: "My",
          name: "MySQL & SQL",
          group: "OS, DB & Platforms",
          color: "#334155",
          kw: "mysql|sql|database",
          uses: [
            {
              title: "Relational Database Design & Integration",
              when: "Backend Systems",
              lines: [
                "Designed normalized SQL schemas and managed MySQL database integration for backend APIs",
                "Handled query optimization, data integrity, and relational connectivity"
              ]
            }
          ]
        },
        {
          n: "16",
          sym: "Wp",
          name: "WordPress",
          group: "OS, DB & Platforms",
          color: "#334155",
          kw: "wordpress|atomplus|bimlane",
          uses: [
            {
              title: "Client Corporate Web Platforms",
              when: "Aug 2024 – Present",
              lines: [
                "Developed and maintained Atomplus Technologies Pvt Ltd (atomplus.in) corporate site using WordPress",
                "Designed and built BIMLANE (bimlane.com) showcasing BIM and MEP engineering services",
                "Managed deployments, updates, ongoing maintenance, and project documentation"
              ]
            }
          ]
        },
        {
          n: "17",
          sym: "Fl",
          name: "Flutter Support",
          group: "OS, DB & Platforms",
          color: "#334155",
          kw: "flutter|android|support",
          uses: [
            {
              title: "Mobile App Maintenance & Bug Resolution",
              when: "Cross-Platform Mobile UI",
              lines: [
                "Maintained and supported Flutter-based Android applications in production",
                "Covered bug fixes, testing, application updates, and resolving user-reported issues"
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Observability",
      color: "#dc2626",
      elements: [
        {
          n: "18",
          sym: "Pm",
          name: "Prometheus",
          group: "Observability",
          color: "#dc2626",
          kw: "prometheus|metrics",
          uses: [
            {
              title: "Time-Series Metric Collection & Alerting",
              when: "DevOps Monitoring",
              lines: [
                "Collected infrastructure and container metrics using Prometheus exporters",
                "Defined threshold rules for proactive server and service health monitoring"
              ]
            }
          ]
        },
        {
          n: "19",
          sym: "Gf",
          name: "Grafana",
          group: "Observability",
          color: "#dc2626",
          kw: "grafana|telemetry",
          uses: [
            {
              title: "Telemetry Dashboards & System Visualization",
              when: "DevOps Monitoring",
              lines: [
                "Built Grafana dashboards to visualize live CPU, memory, and system performance metrics",
                "Connected monitoring panels with Prometheus and AWS CloudWatch data sources"
              ]
            }
          ]
        }
      ]
    }
  ];

  // Flattened elements lookup
  const allElements = [];
  stackGroups.forEach(g => {
    g.elements.forEach(el => {
      allElements.push(el);
    });
  });

  let selectedCategory = -1; // -1 means All
  let pickedElement = allElements[6]; // Default to Terraform ("Tf") for immediate showcase

  function renderPeriodicTable() {
    const container = document.getElementById('ptableContainer');
    if (!container) return;

    // 1. Build Filter Buttons
    const catsContainer = document.getElementById('ptableCats');
    if (catsContainer) {
      let catsHtml = `
        <button type="button" class="cat-btn ${selectedCategory === -1 ? 'on' : ''}" style="--c: var(--primary-red)" data-cat="-1">
          <span class="cat-dot" aria-hidden="true"></span> All Elements (${allElements.length})
        </button>
      `;

      stackGroups.forEach((group, idx) => {
        catsHtml += `
          <button type="button" class="cat-btn ${selectedCategory === idx ? 'on' : ''}" style="--c: ${group.color}" data-cat="${idx}">
            <span class="cat-dot" aria-hidden="true"></span> ${group.name}
          </button>
        `;
      });
      catsContainer.innerHTML = catsHtml;

      catsContainer.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedCategory = parseInt(btn.getAttribute('data-cat'), 10);
          updateCategoryFilter();
        });
      });
    }

    // 2. Build Periodic Table Grid
    let gridHtml = '';
    stackGroups.forEach((group, gIdx) => {
      const isDimmed = selectedCategory >= 0 && selectedCategory !== gIdx;
      gridHtml += `
        <div class="pcol ${isDimmed ? 'dim' : ''}" style="--c: ${group.color}" data-col="${gIdx}">
          <div class="pcol-head">${group.name}</div>
      `;

      group.elements.forEach(el => {
        const isPicked = pickedElement && pickedElement.sym === el.sym;
        gridHtml += `
          <button type="button" class="el ${isPicked ? 'picked' : ''}" style="--c: ${el.color}" data-sym="${el.sym}" title="${el.name}">
            <span class="el-num">${el.n}</span>
            <span class="el-sym">${el.sym}</span>
            <span class="el-name">${el.name}</span>
          </button>
        `;
      });

      gridHtml += `</div>`;
    });
    container.innerHTML = gridHtml;

    // Attach click events on elements
    container.querySelectorAll('.el').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sym = btn.getAttribute('data-sym');
        const found = allElements.find(item => item.sym === sym);
        if (found) {
          pickedElement = found;
          container.querySelectorAll('.el').forEach(elBtn => {
            elBtn.classList.toggle('picked', elBtn.getAttribute('data-sym') === sym);
          });
          renderElementDetail(found);
          if (window.portfolioBgField && window.portfolioBgField.pulse) {
            window.portfolioBgField.pulse(e.clientX, e.clientY, '#e90419', 0.7);
          }
        }
      });
    });

    // 3. Render Initial Element Detail
    if (pickedElement) {
      renderElementDetail(pickedElement);
    }

    // 4. Build Marquee Ticker
    renderMarquee();
  }

  function updateCategoryFilter() {
    const catsContainer = document.getElementById('ptableCats');
    if (catsContainer) {
      catsContainer.querySelectorAll('.cat-btn').forEach(btn => {
        const c = parseInt(btn.getAttribute('data-cat'), 10);
        btn.classList.toggle('on', c === selectedCategory);
      });
    }

    const cols = document.querySelectorAll('.ptable .pcol');
    cols.forEach(col => {
      const gIdx = parseInt(col.getAttribute('data-col'), 10);
      const isDimmed = selectedCategory >= 0 && selectedCategory !== gIdx;
      col.classList.toggle('dim', isDimmed);
    });

    const ptableWrap = document.getElementById('ptableWrap');
    if (ptableWrap) {
      ptableWrap.classList.toggle('filtered', selectedCategory >= 0);
    }
  }

  function renderElementDetail(el) {
    const detailBox = document.getElementById('ptableDetail');
    if (!detailBox) return;

    let usesHtml = '';
    el.uses.forEach(use => {
      let linesHtml = '';
      use.lines.forEach(line => {
        linesHtml += `<div class="diff-line add">+ ${line}</div>`;
      });

      usesHtml += `
        <div class="el-use">
          <div class="el-use-title">
            <b>${use.title}</b>
            <span>${use.when}</span>
          </div>
          ${linesHtml}
        </div>
      `;
    });

    detailBox.innerHTML = `
      <div class="el-detail" style="--c: ${el.color}">
        <div class="el-big" aria-hidden="true">
          <span class="el-big-num">${el.n}</span>
          <span class="el-big-sym">${el.sym}</span>
          <span class="el-big-group">${el.group}</span>
        </div>

        <div class="el-info">
          <div class="el-info-head">
            <h3>${el.name}</h3>
            <span class="el-info-grep">$ git log --grep="${el.kw}"</span>
          </div>
          ${usesHtml}
        </div>

        <button type="button" class="el-close-btn" id="closePtableDetail" aria-label="Close element details">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;

    const closeBtn = document.getElementById('closePtableDetail');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        detailBox.innerHTML = '';
        pickedElement = null;
        document.querySelectorAll('.ptable .el').forEach(btn => btn.classList.remove('picked'));
      });
    }
  }

  function renderMarquee() {
    const track = document.getElementById('stackMarqueeTrack');
    if (!track) return;

    const items = allElements.concat(allElements);
    let html = '';
    items.forEach(el => {
      html += `
        <div class="marquee-pill" style="--c: ${el.color}" data-sym="${el.sym}">
          <span class="pill-dot" aria-hidden="true"></span>
          <span>${el.name}</span>
        </div>
      `;
    });
    track.innerHTML = html;

    track.querySelectorAll('.marquee-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const sym = pill.getAttribute('data-sym');
        const found = allElements.find(item => item.sym === sym);
        if (found) {
          pickedElement = found;
          const groupIdx = stackGroups.findIndex(g => g.elements.some(i => i.sym === sym));
          if (selectedCategory >= 0 && selectedCategory !== groupIdx) {
            selectedCategory = -1;
            updateCategoryFilter();
          }
          const gridEl = document.querySelector(`.ptable .el[data-sym="${sym}"]`);
          if (gridEl) {
            document.querySelectorAll('.ptable .el').forEach(b => b.classList.remove('picked'));
            gridEl.classList.add('picked');
            const ptableWrap = document.getElementById('ptableWrap');
            const isMobileOrTablet = window.innerWidth < 992;
            if (!isMobileOrTablet || (ptableWrap && ptableWrap.classList.contains('expanded'))) {
              gridEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
          }
          renderElementDetail(found);
          if (window.portfolioBgField && window.portfolioBgField.pulse) {
            window.portfolioBgField.pulse(e.clientX, e.clientY, '#e90419', 0.7);
          }
        }
      });
    });
  }

  // View Switcher (Periodic Table vs Classic Cards)
  function setupViewSwitcher() {
    const btnPtable = document.getElementById('viewPtableBtn');
    const btnCards = document.getElementById('viewCardsBtn');
    const ptableView = document.getElementById('stackPtableView');
    const cardsView = document.getElementById('stackCardsView');

    if (!btnPtable || !btnCards || !ptableView || !cardsView) return;

    btnPtable.addEventListener('click', () => {
      btnPtable.classList.add('active');
      btnCards.classList.remove('active');
      ptableView.style.display = 'block';
      cardsView.style.display = 'none';
    });

    btnCards.addEventListener('click', () => {
      btnCards.classList.add('active');
      btnPtable.classList.remove('active');
      ptableView.style.display = 'none';
      cardsView.style.display = 'block';

      // Ensure hidden cards are revealed and progress bars animate smoothly when switched
      cardsView.querySelectorAll('.reveal-on-scroll').forEach(card => {
        card.classList.add('is-revealed');
      });
      requestAnimationFrame(() => {
        cardsView.querySelectorAll('.skill-progress-fill').forEach(fill => {
          const targetWidth = fill.getAttribute('data-progress') || '90%';
          fill.style.width = targetWidth;
        });
      });
    });
  }

  // Mobile & Tablet Expand/Collapse Toggle for Periodic Table
  function setupPtableExpand() {
    const ptableWrap = document.getElementById('ptableWrap');
    const expandBtn = document.getElementById('ptableExpandBtn');
    if (!ptableWrap || !expandBtn) return;

    let isExpanded = false;
    const labelEl = expandBtn.querySelector('.ptable-expand-label');
    const iconEl = expandBtn.querySelector('i');

    function syncExpandState() {
      ptableWrap.classList.toggle('expanded', isExpanded);
      expandBtn.setAttribute('aria-expanded', String(isExpanded));
      if (labelEl) {
        labelEl.textContent = isExpanded
          ? 'Collapse Stack Table'
          : `Expand Full Stack Table (${allElements.length} Elements)`;
      }
      if (iconEl) {
        iconEl.classList.toggle('fa-chevron-down', !isExpanded);
        iconEl.classList.toggle('fa-chevron-up', isExpanded);
      }
    }

    syncExpandState();

    expandBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      syncExpandState();
      if (!isExpanded) {
        ptableWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderPeriodicTable();
    setupViewSwitcher();
    setupPtableExpand();
  });
})();
