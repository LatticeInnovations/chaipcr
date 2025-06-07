# Technical Documentation

This document provides a technical overview of the Open qPCR project. It aims to help developers understand the various components, their interactions, and how to set up and contribute to the project.

## Project Structure

The project is organized into several key directories:

*   **`bioinformatics/`**: Contains scripts and tools for bioinformatics analysis, likely related to qPCR data processing. This includes Julia and R scripts.
*   **`browser/`**: Holds code for a custom browser application, possibly for viewing experiment data or interacting with the device.
*   **`device/`**: Likely contains configuration files and scripts related to the hardware device itself.
*   **`devops/`**: Includes scripts and configuration for deployment, build processes, and continuous integration (Jenkins).
*   **`frontend/`**: Contains the user interface code, likely a web application built with AngularJS (based on file names like `angular.json` and `.coffee` files).
*   **`mock-status-api/`**: A Node.js Express application to simulate the backend API for frontend development.
*   **`modules/`**: Contains kernel modules, device tree files, and installation scripts for hardware support (e.g., LCD touchscreens).
*   **`realtime/`**: Holds C++ code for the real-time control system of the PCR device. This likely handles temperature control, optics, and other hardware interactions.
*   **`touchapp/`**: Contains a modern Angular application designed as a touchscreen interface for the device.
*   **`web/`**: Contains the server-side Ruby on Rails application, providing the main API and serving the `frontend`.
*   **`vm/`**: Contains configurations and scripts for setting up a development Virtual Machine using Chef and Test Kitchen.

Other important files:

*   **`README.md`**: The main README file for the project.
*   **`TECHNICAL_DOCUMENTATION.md`**: This file.
*   **`gulpfile.js`**, **`package.json`**: Indicate the use of Node.js and Gulp for frontend build processes. The root `package.json` also includes dependencies for `mock-status-api`.
*   **`Rakefile`**, **`Gemfile`**: Indicate the use of Ruby and Rake for backend tasks and dependency management.
*   **`karma.conf.js`**: Karma test runner configuration for the AngularJS `frontend`.

## Technologies Used

The project utilizes a diverse set of technologies:

*   **Programming Languages**:
    *   **Ruby**: Primarily for the backend web application (Ruby on Rails in `web/`) and Chef recipes (`vm/`).
    *   **JavaScript/CoffeeScript**: For the AngularJS frontend (`frontend/`). JavaScript is also used for `mock-status-api`.
    *   **TypeScript**: For the Angular `touchapp/`.
    *   **C++**: For the real-time control system (`realtime/`) and the custom browser (`browser/`). (C++11 standard used).
    *   **C**: For Linux kernel module development (`modules/`).
    *   **Julia**: For bioinformatics analysis (`bioinformatics/`).
    *   **R**: For bioinformatics analysis (`bioinformatics/`).
    *   **Python**: Used in some testing scripts (`test/`).
    *   **Shell Scripts (Bash)**: For deployment, build, and various utility tasks (`devops/`, `tools/`, `modules/`).
    *   **Fortran**: Used for some numerical routines in the bioinformatics component.

*   **Frameworks and Libraries**:
    *   **Ruby on Rails (v4.2.8)**: Backend web framework (`web/`).
    *   **AngularJS (v1.x)**: Frontend JavaScript framework (`frontend/`).
    *   **Angular (v6.x)**: Modern TypeScript-based framework (`touchapp/`), using Angular CLI.
    *   **Node.js**: JavaScript runtime environment for frontend tooling, build processes, and the `mock-status-api`.
    *   **Express.js**: Web framework for Node.js, used in `mock-status-api/`.
    *   **Gulp**: Build system for the AngularJS `frontend` assets (`gulpfile.js`, `frontend/tasks/`).
    *   **SCSS (Sass)**: CSS preprocessor used in `frontend/stylesheets/` and `touchapp/src/styles.scss`.
    *   **Qt**: C++ framework, used for the custom browser application (`browser/`) and qmake is used as a build tool in `realtime/` as well.
    *   **Poco C++ Libraries**: Extensively used in `realtime/` (Networking, JSON, XML, Utilities) and shared with `browser/`.
    *   **SOCI**: C++ Database Access Library, used in `realtime/` for MySQL communication.
    *   **Boost C++ Libraries**: Used in `browser/` and `realtime/` (system, chrono).
    *   **jQuery**: JavaScript library (`frontend/javascripts/libs/`).
    *   **D3.js, Fabric.js, Lodash**: Other significant JavaScript libraries used in the AngularJS `frontend`.
    *   **RxJS**: Reactive programming library, integral to Angular (`touchapp/`).
    *   **@ng-bootstrap/ng-bootstrap**: Bootstrap components for Angular (`touchapp/`).
    *   **Simple-Keyboard**: Virtual keyboard component (`touchapp/`).
    *   **Unicorn**: Ruby HTTP server for production deployment of the Rails app (`web/`).
    *   **HTTParty**: Ruby gem for making HTTP requests, used in `web/` to communicate with other services.
    *   **Apipie-Rails, Swagger-Blocks**: For API documentation in the `web/` application.
    *   **Jbuilder, Rabl**: Ruby gems for templating JSON responses in `web/`.
    *   **ActiveRecord-Import**: For bulk data insertion in `web/`.
    *   **Seed-Fu**: For managing database seed data in `web/`.

*   **Testing Frameworks**:
    *   **RSpec**: For Ruby testing in `web/`.
    *   **FactoryGirl (FactoryBot)**: For test data generation in `web/`.
    *   **Capybara**: For acceptance testing in `web/`.
    *   **Karma & Jasmine**: For unit testing both AngularJS `frontend` (via `karma.conf.js` in root) and Angular `touchapp` (via `touchapp/src/karma.conf.js`).
    *   **Protractor**: For end-to-end testing of the Angular `touchapp` (`touchapp/e2e/`).
    *   **PhantomJS**: Headless browser for running Karma tests for the AngularJS `frontend`.
    *   **JSHint & TSLint**: Linters for JavaScript (`.jshintrc`) and TypeScript (`touchapp/tslint.json`).
    *   **Google Test & Google Mock**: For C++ unit testing in `realtime/`.

*   **Build, Deployment, and Provisioning**:
    *   **Jenkins**: Continuous integration server (`devops/jenkins/`).
    *   **Buildroot**: For creating embedded Linux systems (`devops/build/`).
    *   **Bundler**: For managing Ruby gem dependencies.
    *   **Angular CLI**: Build tool for the `touchapp/`.
    *   **qmake**: Build system generator used for `realtime/` and `browser/`.
    *   **Makefiles**: Used for building kernel modules (`modules/`) and other C/C++ components.
    *   **U-Boot**: Bootloader tools and environment configuration (`devops/factory_settings_sdcard/`, `devops/grabimage_sdcard/`).
    *   **Rake**: Ruby build utility (`Rakefile`).
    *   **Chef**: Infrastructure automation and VM provisioning (`vm/`).
        *   **Test Kitchen**: For managing and testing Chef cookbooks and VMs (`vm/`).
        *   **Berkshelf**: For Chef cookbook dependency management (`vm/Berksfile`).
        *   **Policyfiles**: For Chef cookbook version and attribute management (`vm/policyfile_vm_*.rb`).
    *   **Nginx**: Web server, configuration provided for deploying `touchapp/` and potentially as a reverse proxy for `web/`.
    *   **Docker**: Potentially used, though not explicitly clear from file names alone (presence of `vm/` might suggest virtualization which can include Docker).

*   **Virtualization**:
    *   **Vagrant**: Manages VM creation and configuration, often driven by Test Kitchen (`vm/`).
    *   **VirtualBox**: The underlying hypervisor for VMs managed by Vagrant/Test Kitchen (`vm/`).

*   **Database**:
    *   **MySQL**: Used by `realtime/` (via SOCI), `web/` (via `mysql2` gem), `bioinformatics/MySQLforQpcrAnalysis/`, `devops/test/` reporting system, and `mock-status-api`.
    *   **SQLite**: Libraries present in `realtime/libraries/`, but primary DB for `realtime` appears to be MySQL.

*   **Hardware Related**:
    *   **BeagleBone Black**: Suggested by `am335x-boneblack.dtb` files in `devops/factory_settings_sdcard/` and `modules/LCDtouch_V3/`. This is a common single-board computer for embedded systems.
    *   **Linux Kernel Modules**: Custom drivers for specific hardware (`modules/`).
    *   **Device Tree Source Files (`.dts`, `.dtsi`, `.dtb`, `.dtbo`)**: Used for describing hardware configurations for the Linux kernel on embedded devices (`modules/`, `devops/`, `realtime/overlay/`).

*   **Other Tools**:
    *   **PHP**: Used in the `devops/test/` reporting system.
    *   **Rserve**: R server, configured in `devops/device/Rserve/`.

## Key Components and their Interactions
(Remains unchanged)

**Typical Workflow (Inferred):**
(Remains unchanged)

## Data Flow
(Remains unchanged)

## Setup and Build Process (High-Level)
(Entry for Web Backend updated)
*   **Web Backend (`web/`)**: (Detailed in "In-Depth Component Guides")
    *   Install Ruby, Bundler, and MySQL.
    *   Run `bundle install`, `rake db:create`, `rake db:migrate`, `rake db:seed_fu`.
    *   Start with `bundle exec rails server`.

*   **Real-time System (`realtime/`)**: (Detailed in "In-Depth Component Guides")
    *   Set up a C++11 development environment with qmake.
    *   ARM cross-compilation toolchain needed for target builds.
    *   Dependencies (Poco, SOCI, etc.) are pre-compiled in `realtime/libraries/`.

*   **Frontend (`frontend/`)**: (Detailed in "In-Depth Component Guides")
    *   Install Node.js and npm.
    *   Install dependencies (`npm install` from root).
    *   Use Gulp for building and Karma for testing.
    *   May use `mock-status-api` for development.

*   **Touch Application (`touchapp/`)**: (Detailed in "In-Depth Component Guides")
    *   Install Node.js and npm.
    *   Install dependencies (`npm install` in `touchapp/`).
    *   Use Angular CLI (`ng`) for serving, building, and testing.

*   **Mock API Server (`mock-status-api/`)**: (Detailed in "In-Depth Component Guides")
    *   Install Node.js and npm.
    *   Install dependencies (`npm install` in `mock-status-api/` or root).
    *   Requires MySQL database setup.
    *   Run with `npm start` (from root, or `node server.js` in its directory).

*   **Kernel Modules & Hardware Support (`modules/`)**: (Detailed in "In-Depth Component Guides")
    *   Requires ARM cross-compilation toolchain and kernel headers.
    *   Build using Makefiles within specific module directories.
    *   Installation scripts provided for deploying to target.

*   **DevOps/Build System (`devops/`)**: (Detailed in "In-Depth Component Guides")
    *   Requires a Linux environment with necessary build tools (compilers, shell utilities).
    *   Specific tools like Buildroot, cross-compilers for ARM, and Jenkins client tools might be needed depending on the task.

*   **Development Virtual Machine (`vm/`)**: (Detailed in "In-Depth Component Guides")
    *   Requires VirtualBox, Vagrant, and ChefDK.
    *   Managed using Test Kitchen commands (`kitchen create`, `kitchen converge`, etc.).

## Deployment (High-Level)
(Remains unchanged)

## In-Depth Component Guides

This section provides more detailed information about specific sub-systems.

### Web Backend (`web/`)
(Remains unchanged)

### Bioinformatics Sub-System (`bioinformatics/`)
(Remains unchanged)

### Device UI Browser (`browser/`)
(Remains unchanged)

### Device Configuration (`device/`)
(Remains unchanged)

### DevOps and Build System (`devops/`)
(Remains unchanged)

### Main Web User Interface (`frontend/`)
(Remains unchanged)

### Mock API Server (`mock-status-api/`)
(Remains unchanged)

### Kernel Modules & Hardware Support (`modules/`)
(Remains unchanged)

### Real-Time Control System (`realtime/`)
(Remains unchanged)

### Touchscreen Application (`touchapp/`)
(Remains unchanged)

### Development Virtual Machine (`vm/`)
(Remains unchanged)

## Inter-Project Relationships and System Overview

This section summarizes how the different projects within the Open qPCR repository interact to form a cohesive system.

**1. User Interfaces and Backend Interaction:**

*   **`frontend/` (AngularJS Web UI)**: This is the primary web interface for users to interact with the device remotely (e.g., from a desktop browser).
    *   It communicates with the `web/` (Ruby on Rails backend) via a RESTful API.
    *   Through this API, users can define and manage experiments, control users, adjust device settings, and view experiment results.
    *   The `frontend/` application itself is built into static assets (HTML, CSS, JavaScript) which are then served directly by the `web/` project from its `public/` directory.
*   **`touchapp/` (Angular Touchscreen UI)**: A modern touchscreen interface built with Angular (v6+).
    *   It interacts with a backend API. During development, this is proxied to `http://localhost:8080/user-portal/users/` (as per `proxy.config.json`). In a production deployment on the device, this API is likely provided by the `web/` project or potentially a dedicated backend service.
    *   It's designed for on-device interaction and is typically deployed using Nginx to serve its static assets.
*   **`browser/` (Qt Touchscreen UI)**: An older or alternative touchscreen UI built with C++ and Qt's WebKit engine.
    *   It primarily fetches device status by making requests to `http://localhost:8000/status`, which is an endpoint provided by the `realtime/` C++ application.
    *   It renders HTML, CSS, and JavaScript content packaged within its own `resources/` directory, which might also make calls to the `web/` backend for more complex operations if needed.

**2. Core Control and Data Flow (The Device's Brain):**

*   **`realtime/` (C++ Control System)**: This is the heart of the device's operational control.
    *   It directly interfaces with all physical hardware (thermal block, optical sensors, lid mechanism) using low-level Linux interfaces (GPIO, SPI, I2C). Its operation is guided by parameters in `device/configuration.json` and relies on kernel drivers and device tree overlays provided by `modules/`.
    *   It exposes a critical HTTP API (typically on port 8000) for other components to query device status and send control commands (e.g., start/stop experiment).
    *   It manages the precise execution of experiment protocols (cycles, ramps, temperature holds, fluorescence reads) which it fetches from the shared MySQL database.
    *   It logs all raw experimental data (temperature readings per cycle, fluorescence values per channel per well) directly into the MySQL database.
*   **`web/` (Ruby on Rails Backend)**: Acts as the central nervous system for data management and high-level orchestration.
    *   It receives user commands and requests from the various UIs (`frontend/`, `touchapp/`).
    *   When an experiment is initiated, `web/` sends a command to the `realtime/` application's API to start the physical process.
    *   It retrieves raw and processed experiment data from the shared MySQL database (which `realtime/` populates).
    *   It orchestrates data analysis by triggering the `bioinformatics/` component (e.g., calling `juliaserver.jl` or specific R scripts) after an experiment run is complete.
    *   It serves processed data, experiment status, and device settings back to the UIs via its own comprehensive RESTful API.
    *   It manages the database schema (MySQL) through Rails migrations and handles user authentication and authorization.

**3. Data Analysis:**

*   **`bioinformatics/` (Julia/R)**: This component houses the scientific algorithms for qPCR data analysis.
    *   It processes raw fluorescence and temperature data to perform tasks like baseline correction, amplification curve fitting, Cq determination, melt curve analysis, and allelic discrimination.
    *   It is typically invoked by the `web/` project post-experiment, either by making HTTP requests to `juliaserver.jl` (if running as a service) or by executing specific Julia or R scripts.
    *   It fetches necessary data from the MySQL database (or receives it from `web/`) and uses algorithm parameters defined in `device/configuration.json`.
    *   The results of the analysis are then returned to the `web/` project, which stores them in the database and makes them available to the UIs.

**4. Development, Build, and Deployment Infrastructure:**

*   **`devops/`**: This project is responsible for building the entire software stack and creating the deployable image for the device.
    *   It uses Buildroot to create the embedded Linux operating system.
    *   It compiles native code components like `realtime/`, `browser/`, and kernel `modules/`.
    *   It packages the `web/` application, the `frontend/` assets (built by Gulp), the `touchapp/` assets (built by Angular CLI), and the `bioinformatics/` scripts and server into the final device image.
    *   It manages automated builds, testing, and deployment to physical devices or test environments through Jenkins CI/CD pipelines.
*   **`vm/` (Development VM)**: Provides a standardized development environment for all projects.
    *   It uses Chef to provision a VirtualBox VM managed by Vagrant (via Test Kitchen).
    *   This VM comes pre-installed with all necessary tools and services (Ruby, Rails, Node.js, Gulp, Angular CLI, Julia, R, MySQL, C++ compilers, etc.) required to work on any part of the Open qPCR software.
*   **`mock-status-api/`**: Facilitates frontend development in isolation.
    *   This Node.js/Express server mimics the API responses that the `frontend/` or `browser/` UIs would expect from the `realtime/` or `web/` backends.
    *   It allows UI developers to work independently of the full backend stack or physical hardware. It even uses a local MySQL database to simulate some dynamic data, like ongoing experiment temperature logs.

**5. Hardware Enablement:**

*   **`modules/` (Kernel Modules & Drivers)**: This is crucial for making the physical hardware usable by the Linux OS.
    *   It provides Linux kernel drivers (e.g., for specific touchscreen controllers like FT5x0x or ILITEK) and Device Tree Overlays (`.dtbo` files).
    *   These components enable the kernel to recognize, initialize, and manage custom hardware not supported by the generic BeagleBone kernel.
    *   The `devops/` process builds these modules and integrates them into the OS image. The `realtime/` application then relies on these kernel interfaces to control the hardware.
*   **`device/` (Configuration Files)**: These JSON files provide the software stack with essential hardware and operational parameters.
    *   `device.json` acts as a hardware manifest (serial numbers, physical capabilities like plate layout, optical channels).
    *   `configuration.json` defines software versions, thermal operational limits, and default parameters for bioinformatics algorithms.
    *   These files are read by `realtime/`, `bioinformatics/`, and `web/` to adapt behavior to the specific device and ensure correct, safe operation.

**Simplified Data/Control Flow Example (Experiment Run & View):**

1.  **Initiation**: A user defines an experiment protocol using the `frontend/` UI. The `frontend/` sends this definition to the `web/` backend API.
2.  **Storage**: `web/` saves the protocol to the MySQL database.
3.  **Execution Command**: The user starts the experiment via `frontend/`. This sends a command to `web/`, which in turn makes an API call to `realtime/` to begin the experiment.
4.  **Real-Time Process**: `realtime/` loads the protocol from the database. It then controls the device hardware (thermal block, optics) according to the protocol, using settings from `device/configuration.json` and drivers from `modules/`. During the run, `realtime/` collects temperature and fluorescence data and saves it directly to the MySQL database.
5.  **Monitoring**: While the experiment is running, `frontend/` periodically polls `web/` for status updates. `web/` might get this status by querying the `realtime/` API or by checking the latest data in the database.
6.  **Completion & Analysis**: Once `realtime/` finishes the experiment, it updates the status in the database. `web/` detects this completion and triggers the `bioinformatics/` component (e.g., `juliaserver.jl`) to perform data analysis, passing necessary identifiers or data.
7.  **Results Processing**: `bioinformatics/` fetches raw data from the database, applies algorithms (guided by `device/configuration.json`), and returns the processed results (e.g., Cq values, melt curve data) to `web/`.
8.  **Viewing Results**: `web/` stores these processed results in the database. The user can then view these results via the `frontend/`, which fetches them from the `web/` API.

## Further Exploration
(Remains unchanged)
