import http from "k6/http";
import { sleep, check } from "k6";

export const options = {
  vus: 100,
  duration: "10s",
};

function randomString(length: number, charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"): string {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

function randomEmail(): string {
  const domains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "example.com"];
  const allowedChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_.+-";
  const username = randomString(8, allowedChars);
  const domain = domains[Math.floor(Math.random() * domains.length)]!;
  return `${username}@${domain}`;
}

function randomName(): { first: string; last: string } {
  const firstNames = ["Alex", "Jordan", "Taylor", "Casey", "Morgan", "Riley", "Avery", "Quinn", "Blake", "Cameron"];
  const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"];
  
  return {
    first: firstNames[Math.floor(Math.random() * firstNames.length)]!,
    last: lastNames[Math.floor(Math.random() * lastNames.length)]!
  };
}

function randomFutureDate(): string {
  const now = new Date();
  const futureDate = new Date(now.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
  return futureDate.toISOString();
}

function randomCourseData() {
  const courseNames = [
    "Introduction to Programming",
    "Advanced Web Development",
    "Data Science Fundamentals",
    "Machine Learning Basics",
    "Digital Marketing Strategy",
    "Project Management Essentials",
    "UI/UX Design Principles",
    "Database Management",
    "Cybersecurity Fundamentals",
    "Cloud Computing Overview"
  ];
  
  const descriptions = [
    "A comprehensive course covering the fundamentals and practical applications.",
    "Learn industry best practices and cutting-edge techniques.",
    "Master the essential skills needed for success in this field.",
    "From beginner to advanced concepts in an easy-to-follow format.",
    "Hands-on learning with real-world projects and examples."
  ];
  
  const backgroundImages = [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1501504905252-473c47e087f8",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1497486751825-1233686d5d80"
  ];
  
  return {
    course_name: courseNames[Math.floor(Math.random() * courseNames.length)]!,
    background_src: backgroundImages[Math.floor(Math.random() * backgroundImages.length)]!,
    description: descriptions[Math.floor(Math.random() * descriptions.length)]!,
    category: "general"
  };
}

export default function () {
  const url = "https://api.xams.online/api/auth/sign-up";
  
  const names = randomName();
  const username = randomString(8, "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"); 
  const email = randomEmail();
  const password = "P@ssw0rdXD"; // Dummy Password
  
  const payload = {
    username: username,
    email: email,
    password: password,
    profile_url: `https://example.com/profile/${username.toLowerCase()}`,
    bio: "Not set yet",
    status: {
      is_banned: true,
      ban_until: randomFutureDate(),
      ban_reason: "Test user - automated load test"
    },
    role: "student",
    info: {
      first_name: names.first,
      last_name: names.last
    }
  };

  

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const simulateToHome = http.get("https://xams.online/");
  const toHomeSuccess = check(simulateToHome, {
    "to home status is 2xx": (r) => r.status >= 200 && r.status < 300,
  });
  
  if (!toHomeSuccess) {
    console.log(`To home failed with status ${simulateToHome.status}: ${simulateToHome.body}`);
    sleep(0.25);
    return;
  }

  const simulateToSignIn = http.get("https://xams.online/member/sign-in");
  const toSignInSuccess = check(simulateToSignIn, {
    "to sign in status is 2xx": (r) => r.status >= 200 && r.status < 300,
  });
  
  if (!toSignInSuccess) {
    console.log(`To sign in failed with status ${simulateToSignIn.status}: ${simulateToSignIn.body}`);
    sleep(0.25);
    return;
  }

  const signupRes = http.post(url, JSON.stringify(payload), params);

  const signupSuccess = check(signupRes, {
    "signup status is 2xx": (r) => r.status >= 200 && r.status < 300,
    "signup response time < 2000ms": (r) => r.timings.duration < 2000,
  });

  if (signupRes.status < 200 || signupRes.status >= 300) {
    console.log(`Signup failed with status ${signupRes.status}: ${signupRes.body}`);
    sleep(0.25);
    return;
  }

  const cookies = signupRes.cookies;
  let cookieString = "";
  if (cookies) {
    Object.keys(cookies).forEach(key => {
      const cookieArray = cookies[key];
      if (cookieArray && cookieArray.length > 0 && cookieArray[0]) {
        if (cookieString) cookieString += "; ";
        cookieString += `${key}=${cookieArray[0].value}`;
      }
    });
  }

  if (signupSuccess && cookieString) {
    sleep(0.1); 
    
    const courseUrl = "https://api.xams.online/api/course";
    const courseData = randomCourseData();
    
    const courseParams = {
      headers: {
        'Content-Type': 'application/json',
        'Cookie': cookieString
      },
    };
    
    const courseRes = http.post(courseUrl, JSON.stringify(courseData), courseParams);

    console.log(`Course creation attempt for "${courseData.course_name}":`)
    console.log(`  Status: ${courseRes.status}`);
    console.log(`  Headers: ${JSON.stringify(courseRes.headers)}`);
    console.log(`  Body: ${courseRes.body}`);
    console.log(`  Response time: ${courseRes.timings.duration}ms`);

    check(courseRes, {
      "course creation status is 2xx": (r) => r.status >= 200 && r.status < 300,
      "course creation response time < 2000ms": (r) => r.timings.duration < 2000,
    });
    
    check(courseRes, {
      "course creation status is 201": (r) => r.status === 201,
      "course creation status is exactly 200": (r) => r.status === 200,
    });
  }

  sleep(0.25);
}
