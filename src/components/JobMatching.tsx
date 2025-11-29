import { useState, useEffect } from 'react';
import { Briefcase, Target, TrendingUp, BookOpen, Award, CheckCircle2, XCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { JobPosting, JobMatch, SkillRecommendation } from '../types';

export function JobMatching() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [matches, setMatches] = useState<JobMatch[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [skillRecs, setSkillRecs] = useState<SkillRecommendation[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    loadJobs();
    loadMatches();
  }, []);

  const loadJobs = async () => {
    const { data } = await supabase
      .from('job_postings')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    if (data) setJobs(data);
  };

  const loadMatches = async () => {
    const { data: resumes } = await supabase
      .from('resumes')
      .select('id')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false })
      .limit(1);

    if (resumes?.[0]) {
      const { data } = await supabase
        .from('job_matches')
        .select('*')
        .eq('resume_id', resumes[0].id);

      if (data) setMatches(data);
    }
  };

  const analyzeMatch = async (job: JobPosting) => {
    setSelectedJob(job);
    setAnalyzing(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockMatch: JobMatch = {
      id: Math.random().toString(),
      resume_id: 'resume-1',
      job_id: job.id,
      match_score: Math.floor(Math.random() * 30) + 70,
      missing_skills: ['Docker', 'Kubernetes', 'AWS'],
      matching_skills: ['React', 'Node.js', 'Python'],
      recommendations: [
        'Add more quantifiable achievements to your experience',
        'Include relevant certifications',
        'Emphasize leadership experience',
      ],
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    const mockSkillRecs: SkillRecommendation[] = [
      {
        skill: 'Docker',
        priority: 'high',
        resources: [
          { title: 'Docker for Beginners', url: '#', type: 'course', platform: 'Udemy' },
          { title: 'Docker Official Docs', url: '#', type: 'documentation', platform: 'Docker' },
        ],
      },
      {
        skill: 'Kubernetes',
        priority: 'high',
        resources: [
          { title: 'Kubernetes Basics', url: '#', type: 'course', platform: 'Coursera' },
          { title: 'K8s Tutorial', url: '#', type: 'tutorial', platform: 'YouTube' },
        ],
      },
      {
        skill: 'AWS',
        priority: 'medium',
        resources: [
          { title: 'AWS Cloud Practitioner', url: '#', type: 'course', platform: 'AWS Training' },
        ],
      },
    ];

    setMatches([mockMatch, ...matches]);
    setSkillRecs(mockSkillRecs);
    setAnalyzing(false);
  };

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getMatchBg = (score: number) => {
    if (score >= 80) return 'bg-green-500/10 border-green-500/50';
    if (score >= 60) return 'bg-yellow-500/10 border-yellow-500/50';
    return 'bg-red-500/10 border-red-500/50';
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-700 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
            <Briefcase className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Job Recommendations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => {
            const match = matches.find((m) => m.job_id === job.id);
            return (
              <div
                key={job.id}
                className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all duration-200 cursor-pointer group"
                onClick={() => analyzeMatch(job)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm text-slate-400">{job.company}</p>
                  </div>
                  {match && (
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchBg(match.match_score)}`}>
                      <span className={getMatchColor(match.match_score)}>{match.match_score}% Match</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.required_skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                  {job.required_skills.length > 3 && (
                    <span className="px-3 py-1 bg-slate-700 text-slate-400 rounded-full text-xs font-medium">
                      +{job.required_skills.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>{job.location}</span>
                  <span className="text-blue-400 font-medium">Analyze Match →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {analyzing && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-700 p-8">
          <div className="flex items-center justify-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="text-white font-medium">Analyzing job match with AI...</p>
          </div>
        </div>
      )}

      {selectedJob && !analyzing && matches.find((m) => m.job_id === selectedJob.id) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-700 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-2 rounded-lg">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Match Analysis</h3>
            </div>

            {(() => {
              const match = matches.find((m) => m.job_id === selectedJob.id)!;
              return (
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-300">Match Score</span>
                      <span className={`text-2xl font-bold ${getMatchColor(match.match_score)}`}>
                        {match.match_score}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500"
                        style={{ width: `${match.match_score}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-slate-300 mb-3 flex items-center">
                      <CheckCircle2 className="h-4 w-4 mr-2 text-green-400" />
                      Matching Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {match.matching_skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-medium border border-green-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-slate-300 mb-3 flex items-center">
                      <XCircle className="h-4 w-4 mr-2 text-red-400" />
                      Missing Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {match.missing_skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-medium border border-red-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-slate-300 mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-blue-400" />
                      Recommendations
                    </h4>
                    <ul className="space-y-2">
                      {match.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start text-sm text-slate-400">
                          <span className="text-blue-400 mr-2">•</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-700 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Skill Development</h3>
            </div>

            <div className="space-y-6">
              {skillRecs.map((rec) => (
                <div key={rec.skill} className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white flex items-center">
                      <Award className="h-4 w-4 mr-2 text-purple-400" />
                      {rec.skill}
                    </h4>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        rec.priority === 'high'
                          ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                          : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                      }`}
                    >
                      {rec.priority} priority
                    </span>
                  </div>

                  <div className="space-y-2">
                    {rec.resources.map((resource, idx) => (
                      <a
                        key={idx}
                        href={resource.url}
                        className="block p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors border border-slate-700 hover:border-purple-500/50"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-white font-medium">{resource.title}</span>
                          <span className="text-xs text-slate-400">{resource.platform}</span>
                        </div>
                        <span className="text-xs text-purple-400 capitalize">{resource.type}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
