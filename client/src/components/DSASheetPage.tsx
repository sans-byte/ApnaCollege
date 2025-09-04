import React, { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { Topic } from "../types";
import { useAuth } from "../context/AuthContext";
import { apiService } from "../services/api";
import Header from "./Header";
import TopicAccordion from "./TopicAccordion";
import LoginPage from "./LoginPage";

const DSASheetPage: React.FC = () => {
  const { user, isLoading: authLoading } = useAuth();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [userCompletedProblems, setUserCompletedProblems] = useState<string[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && !authLoading) {
      fetchSheetData();
    }
  }, [user?.id, authLoading]);

  const fetchSheetData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await apiService.getSheetData();
      setTopics(data.topics);
      setUserCompletedProblems(data.userCompletedProblems);
    } catch (error) {
      console.error("Error fetching sheet data:", error);
      setError("Failed to load DSA sheet data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleProgressUpdate = (completedProblems: string[]) => {
    setUserCompletedProblems(completedProblems);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="flex items-center space-x-3 text-white">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          <span className="text-lg">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6 max-w-md">
          <p className="text-red-400 text-center">{error}</p>
          <button
            onClick={fetchSheetData}
            className="mt-4 w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Header totalProblems={0} completedProblems={0} />
        <div className="flex items-center justify-center py-20">
          <div className="flex items-center space-x-3 text-white">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            <span className="text-lg">Loading DSA problems...</span>
          </div>
        </div>
      </div>
    );
  }

  const totalProblems = topics.reduce(
    (total, topic) => total + topic.problems.length,
    0
  );
  const completedProblems = userCompletedProblems.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header
        totalProblems={totalProblems}
        completedProblems={completedProblems}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Master Data Structures & Algorithms
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive collection of essential DSA problems to help you
            prepare for technical interviews. Track your progress and master the
            fundamentals step by step.
          </p>
        </div>

        <div className="space-y-4">
          {topics.map((topic) => (
            <TopicAccordion
              key={topic._id}
              topic={topic}
              userCompletedProblems={userCompletedProblems}
              onProgressUpdate={handleProgressUpdate}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-400 text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Keep going! Consistency is the key to success.</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DSASheetPage;
