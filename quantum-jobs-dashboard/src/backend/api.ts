// Quantum Jobs API - Uses external IBM jobs API
// This runs on Cloudflare Workers at the edge

// Job interface matching the external API structure
interface ExternalJobData {
  "Category": string;
  "Job Title": string;
  "Level": string;
  "Location": string;
  "Job Link": string;
}

interface ExternalApiResponse {
  success: boolean;
  count: number;
  data: ExternalJobData[];
}

// Internal job interface for our frontend
interface QuantumJob {
  id: string;
  title: string;
  category: string;
  level: string;
  location: string;
  url: string;
  scrapedAt: string;
}

interface JobsResponse {
  jobs: QuantumJob[];
  totalCount: number;
  lastUpdated: string;
}

// Cache quantum jobs data (in production, you'd use KV or D1)
let cachedJobs: JobsResponse | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

// Function to fetch quantum jobs from external API
async function fetchQuantumJobs(): Promise<JobsResponse> {
  try {
    // Check cache first
    const now = Date.now();
    if (cachedJobs && (now - lastFetchTime) < CACHE_DURATION) {
      return cachedJobs;
    }

    console.log('Fetching fresh data from external API...');
    
    const response = await fetch('https://ibm-jobs.onrender.com/api/jobs');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const externalData: ExternalApiResponse = await response.json();
    
    if (!externalData.success || !externalData.data) {
      throw new Error('Invalid API response format');
    }
    
    const timestamp = new Date().toISOString();
    
    // Transform external data to our internal format
    const jobs: QuantumJob[] = externalData.data.map((jobData, index) => ({
      id: `quantum-${index + 1}`,
      title: jobData["Job Title"],
      category: jobData.Category,
      level: jobData.Level,
      location: jobData.Location,
      url: jobData["Job Link"],
      scrapedAt: timestamp
    }));
    
    const result: JobsResponse = {
      jobs,
      totalCount: externalData.count,
      lastUpdated: timestamp
    };
    
    // Cache the results
    cachedJobs = result;
    lastFetchTime = now;
    
    return result;
  } catch (error) {
    console.error('Error fetching quantum jobs:', error);
    
    // Return cached data if available, otherwise empty response
    if (cachedJobs) {
      return cachedJobs;
    }
    
    return {
      jobs: [],
      totalCount: 0,
      lastUpdated: new Date().toISOString()
    };
  }
}

// Helper function for CORS headers
function corsHeaders(origin: string): HeadersInit {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json",
  };
}

// Main worker handler
export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const method = request.method;
    const origin = request.headers.get("Origin") || "*";
    
    // Handle CORS preflight
    if (method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders(origin) });
    }
    
    // Router - match paths and methods
    try {
      // GET /api/health - Health check endpoint
      if (url.pathname === "/api/health" && method === "GET") {
        return Response.json(
          { 
            status: "healthy", 
            timestamp: new Date().toISOString(),
            version: "1.0.0"
          },
          { headers: corsHeaders(origin) }
        );
      }
      
      // GET /api/quantum-jobs - Fetch quantum jobs from external API
      if (url.pathname === "/api/quantum-jobs" && method === "GET") {
        try {
          const jobsData = await fetchQuantumJobs();
          
          return Response.json(
            jobsData,
            { headers: corsHeaders(origin) }
          );
        } catch (error) {
          console.error('Failed to fetch quantum jobs:', error);
          return Response.json(
            { 
              error: "Failed to fetch quantum jobs",
              jobs: [],
              totalCount: 0,
              lastUpdated: new Date().toISOString()
            },
            { status: 500, headers: corsHeaders(origin) }
          );
        }
      }
      

      
      // 404 for unmatched routes
      return Response.json(
        { error: "Not Found", path: url.pathname },
        { status: 404, headers: corsHeaders(origin) }
      );
      
    } catch (error) {
      console.error("API Error:", error);
      return Response.json(
        { error: "Internal Server Error" },
        { status: 500, headers: corsHeaders(origin) }
      );
    }
  }
};

// Environment bindings for Cloudflare Workers
// interface Env {
//   QUANTUM_JOBS_KV: KVNamespace;  // For caching job data
//   IBM_API_KEY?: string;          // Optional IBM API key
// } 