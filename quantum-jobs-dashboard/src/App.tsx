import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Briefcase, 
  MapPin, 
  Clock, 
  ExternalLink, 
  Atom, 
  Filter, 
  RefreshCw,
  TrendingUp
} from "lucide-react";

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

export default function QuantumJobsDashboard() {
  const [jobs, setJobs] = useState<QuantumJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [lastUpdated, setLastUpdated] = useState<string>("");
  
  // Fetch quantum jobs data
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/quantum-jobs');
      if (!response.ok) {
        throw new Error('Failed to fetch jobs');
      }
      const data: JobsResponse = await response.json();
      setJobs(data.jobs);
      setLastUpdated(data.lastUpdated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchJobs();
  }, []);
  
  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || job.category === categoryFilter;
    const matchesLevel = levelFilter === "all" || job.level === levelFilter;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });
  
  // Get unique categories and levels for filters
  const categories = Array.from(new Set(jobs.map(job => job.category)));
  const levels = Array.from(new Set(jobs.map(job => job.level)));
  
  // Get stats for the dashboard
  const stats = {
    total: jobs.length,
    categories: categories.length,
    locations: Array.from(new Set(jobs.map(job => job.location))).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Quantum background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-500/20 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
      </div>
      {/* Header */}
      <header className="relative border-b bg-white/80 backdrop-blur-sm dark:bg-slate-900/80 quantum-border">
        <div className="container mx-auto px-4 py-6 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl quantum-gradient quantum-glow">
                <Atom className="h-6 w-6 text-white animate-spin" style={{animationDuration: '3s'}} />
              </div>
              <div>
                <h1 className="text-2xl font-bold quantum-text-gradient font-quantum">
                  Quantum Jobs Tracker
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-mono">
                  Live IBM Quantum Computing Careers
                </p>
              </div>
            </div>
            <Button 
              onClick={fetchJobs} 
              variant="outline" 
              size="sm" 
              disabled={loading}
              className="gap-2 quantum-glow hover:quantum-glow"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <Card className="quantum-card quantum-stats-card quantum-animate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-quantum">Total Positions</CardTitle>
              <Briefcase className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold quantum-text-gradient font-mono">{stats.total}</div>
              <p className="text-xs text-muted-foreground">
                Quantum computing roles available
              </p>
            </CardContent>
          </Card>
          
          <Card className="quantum-card quantum-stats-card quantum-animate" style={{animationDelay: '0.5s'}}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-quantum">Categories</CardTitle>
              <TrendingUp className="h-4 w-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold quantum-text-gradient font-mono">{stats.categories}</div>
              <p className="text-xs text-muted-foreground">
                Different job categories
              </p>
            </CardContent>
          </Card>
          
          <Card className="quantum-card quantum-stats-card quantum-animate" style={{animationDelay: '1s'}}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-quantum">Locations</CardTitle>
              <MapPin className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold quantum-text-gradient font-mono">{stats.locations}</div>
              <p className="text-xs text-muted-foreground">
                Global opportunities
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 quantum-card quantum-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-quantum">
              <Filter className="h-5 w-5 text-indigo-500" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search jobs by title, category, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="sm:w-[200px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="sm:w-[200px]">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {levels.map(level => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {lastUpdated && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Last updated: {new Date(lastUpdated).toLocaleString()}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Jobs Grid */}
        {error && (
          <Card className="mb-8 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
            <CardContent className="pt-6">
              <p className="text-red-700 dark:text-red-300 font-mono">Error: {error}</p>
              <Button onClick={fetchJobs} className="mt-4 quantum-gradient border-0" variant="outline">
                Try Again
              </Button>
            </CardContent>
          </Card>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="bg-white/60 backdrop-blur-sm dark:bg-slate-800/60">
                <CardHeader>
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <Card className="quantum-card">
            <CardContent className="py-12 text-center">
              <Atom className="mx-auto h-12 w-12 text-indigo-400 animate-spin" style={{animationDuration: '3s'}} />
              <h3 className="mt-4 text-lg font-semibold font-quantum">No jobs found</h3>
              <p className="text-muted-foreground">
                {searchTerm || categoryFilter !== "all" || levelFilter !== "all" 
                  ? "Try adjusting your search or filters"
                  : "No quantum jobs are currently available"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {filteredJobs.length} of {jobs.length} positions
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredJobs.map((job, index) => (
                <Card 
                  key={job.id} 
                  className="group quantum-card transition-all duration-300 hover:quantum-glow hover:scale-105"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <Badge variant="secondary" className="text-xs bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0">
                        {job.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs quantum-border">
                        {job.level}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight font-quantum group-hover:quantum-text-gradient transition-all">
                      {job.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-indigo-500" />
                        <span className="font-mono text-xs">{job.location}</span>
                      </div>
                      
                      <Button 
                        asChild 
                        className="w-full quantum-gradient hover:shadow-lg transition-all duration-300 hover:scale-105 border-0"
                        size="sm"
                      >
                        <a 
                          href={job.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 font-quantum"
                        >
                          View Job
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
