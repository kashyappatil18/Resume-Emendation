import { useState } from 'react';
import { Sparkles, Download, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react';

export function ResumeOptimizer() {
  const [optimizing, setOptimizing] = useState(false);
  const [optimized, setOptimized] = useState(false);
  const [atsScore, setAtsScore] = useState(0);

  const handleOptimize = async () => {
    setOptimizing(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setAtsScore(Math.floor(Math.random() * 15) + 85);
    setOptimized(true);
    setOptimizing(false);
  };

  const handleFeedback = async (approved: boolean) => {
    if (approved) {
      alert('Great! Your optimized resume is ready to download.');
    } else {
      setOptimized(false);
      alert('Let\'s try optimizing again with different parameters.');
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-700 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">AI Resume Optimizer</h2>
      </div>

      {!optimized && !optimizing && (
        <div className="text-center py-12">
          <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mb-6">
            <Sparkles className="h-16 w-16 text-purple-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Optimize Your Resume with AI
          </h3>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Our AI will enhance your resume content, improve ATS compatibility, add impactful action
            verbs, and align it perfectly with your target job description.
          </p>
          <button
            onClick={handleOptimize}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-purple-500/50"
          >
            Start Optimization
          </button>
        </div>
      )}

      {optimizing && (
        <div className="text-center py-12">
          <div className="inline-block animate-pulse p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mb-6">
            <RefreshCw className="h-16 w-16 text-purple-400 animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-4">
            AI is Optimizing Your Resume...
          </h3>
          <div className="space-y-2 text-sm text-slate-400 max-w-md mx-auto">
            <p className="flex items-center justify-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Analyzing content structure
            </p>
            <p className="flex items-center justify-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Enhancing keyword density
            </p>
            <p className="flex items-center justify-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Improving ATS compatibility
            </p>
            <p className="flex items-center justify-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Refining action verbs
            </p>
          </div>
        </div>
      )}

      {optimized && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Optimization Complete!</h3>
              <div className="text-right">
                <p className="text-sm text-slate-400">ATS Score</p>
                <p className="text-3xl font-bold text-green-400">{atsScore}%</p>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-1000"
                style={{ width: `${atsScore}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700">
              <h4 className="text-sm font-medium text-slate-300 mb-4">Improvements Made</h4>
              <ul className="space-y-3">
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-green-400 mr-2">✓</span>
                  Enhanced 12 bullet points with action verbs
                </li>
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-green-400 mr-2">✓</span>
                  Added 8 industry-specific keywords
                </li>
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-green-400 mr-2">✓</span>
                  Improved formatting for ATS compatibility
                </li>
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-green-400 mr-2">✓</span>
                  Quantified 5 achievements with metrics
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700">
              <h4 className="text-sm font-medium text-slate-300 mb-4">Next Steps</h4>
              <ul className="space-y-3">
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-blue-400 mr-2">1.</span>
                  Review the optimized content below
                </li>
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-blue-400 mr-2">2.</span>
                  Provide feedback for refinement
                </li>
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-blue-400 mr-2">3.</span>
                  Download your enhanced resume
                </li>
                <li className="flex items-start text-sm text-slate-400">
                  <span className="text-blue-400 mr-2">4.</span>
                  Apply to matching job postings
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700">
            <h4 className="text-sm font-medium text-slate-300 mb-4">Preview</h4>
            <div className="bg-white rounded-lg p-8 text-slate-900 space-y-4 max-h-96 overflow-y-auto">
              <div>
                <h5 className="text-2xl font-bold">John Doe</h5>
                <p className="text-sm text-slate-600">john@example.com | +1 234 567 8900</p>
              </div>

              <div>
                <h6 className="text-sm font-bold text-slate-700 uppercase mb-2">Professional Summary</h6>
                <p className="text-sm">
                  Results-driven Software Developer with 3+ years of experience delivering scalable web
                  applications. Specialized in React, Node.js, and Python with proven track record of
                  improving application performance by 40% and reducing deployment time by 60%.
                </p>
              </div>

              <div>
                <h6 className="text-sm font-bold text-slate-700 uppercase mb-2">Experience</h6>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold">Software Developer - Tech Corp</p>
                    <p className="text-xs text-slate-600">2020 - Present</p>
                    <ul className="text-sm list-disc list-inside space-y-1 mt-2">
                      <li>Architected and deployed 5+ enterprise-level web applications using React and Node.js</li>
                      <li>Optimized database queries, resulting in 45% improvement in response time</li>
                      <li>Collaborated with cross-functional teams of 8+ members in Agile environment</li>
                      <li>Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-slate-700">
            <div>
              <p className="text-sm font-medium text-slate-300 mb-2">Are you satisfied with this version?</p>
              <p className="text-xs text-slate-400">Your feedback helps improve future optimizations</p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => handleFeedback(false)}
                className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg transition-all duration-200"
              >
                <ThumbsDown className="h-4 w-4" />
                <span>Refine More</span>
              </button>
              <button
                onClick={() => handleFeedback(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-green-500/50"
              >
                <ThumbsUp className="h-4 w-4" />
                <span>Approve</span>
              </button>
              <button
                onClick={() => alert('Download started!')}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
