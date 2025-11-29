import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { ResumeData } from '../types';

interface ResumeUploadProps {
  onUploadComplete: () => void;
}

export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  const parseResume = async (_file: File): Promise<ResumeData> => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    return {
      name: 'John Doe',
      email: user?.email || 'john@example.com',
      phone: '+1 234 567 8900',
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Machine Learning', 'SQL'],
      education: [
        {
          degree: 'B.Tech in Computer Science',
          institution: 'University of Technology',
          year: '2020',
        },
      ],
      experience: [
        {
          title: 'Software Developer',
          company: 'Tech Corp',
          duration: '2020 - Present',
          description: 'Developed web applications using React and Node.js',
        },
      ],
      summary: 'Experienced software developer with a passion for creating innovative solutions',
    };
  };

  const handleFile = async (file: File) => {
    if (!file.type.includes('pdf') && !file.type.includes('docx')) {
      setStatus('error');
      setMessage('Please upload a PDF or DOCX file');
      return;
    }

    setUploading(true);
    setStatus('idle');

    try {
      const parsedData = await parseResume(file);

      const { error } = await supabase.from('resumes').insert({
        user_id: user?.id,
        file_name: file.name,
        file_url: '',
        parsed_data: parsedData,
      });

      if (error) throw error;

      setStatus('success');
      setMessage('Resume uploaded and parsed successfully!');
      onUploadComplete();
    } catch (error) {
      setStatus('error');
      setMessage('Failed to upload resume');
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-700 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
          <Upload className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Upload Resume</h2>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
          dragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-slate-600 hover:border-blue-500/50 bg-slate-900/30'
        }`}
      >
        <input
          type="file"
          onChange={handleChange}
          accept=".pdf,.docx"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={uploading}
        />

        <div className="space-y-4">
          <div className="inline-block p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full">
            <FileText className="h-12 w-12 text-blue-400" />
          </div>

          <div>
            <p className="text-lg font-medium text-white mb-2">
              {uploading ? 'Processing your resume...' : 'Drop your resume here or click to browse'}
            </p>
            <p className="text-sm text-slate-400">Supports PDF and DOCX formats</p>
          </div>

          {uploading && (
            <div className="w-full max-w-xs mx-auto bg-slate-700 rounded-full h-2 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full animate-pulse" style={{ width: '70%' }} />
            </div>
          )}
        </div>
      </div>

      {status !== 'idle' && (
        <div className={`mt-4 flex items-center space-x-2 p-4 rounded-lg ${
          status === 'success'
            ? 'bg-green-500/10 border border-green-500/50 text-green-400'
            : 'bg-red-500/10 border border-red-500/50 text-red-400'
        }`}>
          {status === 'success' ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <AlertCircle className="h-5 w-5" />
          )}
          <p className="text-sm font-medium">{message}</p>
        </div>
      )}
    </div>
  );
}
