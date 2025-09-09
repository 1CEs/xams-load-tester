# 🚀 XAMS Load Tester

A comprehensive load testing suite for the **XAMS** (eXtended Academic Management System) platform, built with **k6** and **TypeScript**. This tool simulates realistic user behavior including account registration, authentication, and course creation to test system performance under load.

## 📋 Table of Contents

- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [Configuration](#-configuration)
- [Test Scenarios](#-test-scenarios)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

- **Multi-step User Journey Testing**: Simulates complete user workflows from homepage visit to course creation
- **Realistic Data Generation**: Creates random but valid user profiles, emails, and course data
- **Performance Monitoring**: Tracks response times and success rates
- **Configurable Load Parameters**: Easy adjustment of virtual users and test duration
- **Cookie-based Session Management**: Maintains authentication state across requests
- **Detailed Logging**: Comprehensive output for debugging and analysis
- **TypeScript Support**: Full type safety and IntelliSense support

## 🔧 Prerequisites

Before running this load tester, ensure you have the following installed:

- **[Bun](https://bun.com)** v1.2.21 or later
- **[k6](https://k6.io/)** load testing tool
- **TypeScript** v5 or later
- **Node.js** (for TypeScript compilation)

## 📦 Installation

### 1. Clone and Setup Project

```bash
git clone <repository-url>
cd xams-load-tester
bun install
```

### 2. Install k6

For detailed k6 installation instructions, see [INSTALL_K6.md](./INSTALL_K6.md).

**Quick install options:**

```bash
# Using Chocolatey
choco install k6

# Using winget
winget install k6

# Or download from GitHub releases
# https://github.com/grafana/k6/releases
```

### 3. Verify Installation

```bash
k6 version
bun --version
```

## 🎯 Usage

### Basic Load Test

Run the default load test configuration:

```bash
k6 run index.ts
```

### Custom Configuration

Modify the test parameters by editing the `options` object in `index.ts`:

```typescript
export const options = {
  vus: 100,        // Number of virtual users
  duration: "10s", // Test duration
};
```

### Environment Variables

You can customize the target URL (though currently hardcoded for XAMS):

```bash
$env:URL="https://your-target-domain.com"
k6 run index.ts
```

## ⚙️ Configuration

### Load Test Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `vus` | 100 | Number of concurrent virtual users |
| `duration` | "10s" | Duration of the load test |
| `response_timeout` | 2000ms | Maximum acceptable response time |

### Test Data Configuration

The test generates random data for:
- **Usernames**: 8-character alphanumeric strings
- **Emails**: Random addresses with common domains
- **Names**: Selection from predefined first/last name pools
- **Courses**: Random course names, descriptions, and background images
- **Passwords**: Fixed test password (`P@ssw0rdXD`)

## 🧪 Test Scenarios

### 1. Homepage Visit Simulation
- **Endpoint**: `GET https://xams.online/`
- **Purpose**: Simulate initial site visit
- **Success Criteria**: 2xx status code

### 2. Sign-in Page Access
- **Endpoint**: `GET https://xams.online/member/sign-in`
- **Purpose**: Simulate navigation to authentication page
- **Success Criteria**: 2xx status code

### 3. User Registration
- **Endpoint**: `POST https://api.xams.online/api/auth/sign-up`
- **Purpose**: Test account creation under load
- **Payload**: Complete user profile with banned status for testing
- **Success Criteria**: 2xx status code, response time < 2000ms

### 4. Course Creation
- **Endpoint**: `POST https://api.xams.online/api/course`
- **Purpose**: Test authenticated course creation
- **Authentication**: Cookie-based session from registration
- **Success Criteria**: 201 or 200 status code, response time < 2000ms

## 📁 Project Structure

```
xams-load-tester/
├── index.ts           # Main load test script
├── package.json       # Project dependencies and metadata
├── tsconfig.json      # TypeScript configuration
├── bun.lock          # Dependency lock file
├── README.md         # Project documentation
├── INSTALL_K6.md     # k6 installation guide
└── .gitignore        # Git ignore patterns
```

## 🌐 API Endpoints

### Authentication API
- **Sign Up**: `POST /api/auth/sign-up`
  - Creates new user account with profile information
  - Returns authentication cookies for session management

### Course Management API
- **Create Course**: `POST /api/course`
  - Requires authentication (cookies from sign-up)
  - Creates new course with metadata

### Frontend Routes
- **Homepage**: `GET /`
- **Sign In Page**: `GET /member/sign-in`

## 📊 Output and Metrics

The load tester provides detailed output including:

- **HTTP Response Status Codes**
- **Response Times** (in milliseconds)
- **Success/Failure Rates**
- **Cookie Management Status**
- **Course Creation Attempts** with full response details

### Sample Output
```
Course creation attempt for "Advanced Web Development":
  Status: 201
  Headers: {"content-type":"application/json"}
  Body: {"id":"course_123","status":"created"}
  Response time: 145ms
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project was created using `bun init` in bun v1.2.21. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

---

**Built with ❤️ for performance testing the XAMS platform**
