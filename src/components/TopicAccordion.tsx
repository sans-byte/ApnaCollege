import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Topic } from "../types";
import { useAuth } from "../context/AuthContext";
import { apiService } from "../services/api";
import ProblemRow from "./ProblemRow";

interface TopicAccordionProps {
  topic: Topic;
  userCompletedProblems: string[];
  onProgressUpdate: (completedProblems: string[]) => void;
}

const TopicAccordion: React.FC<TopicAccordionProps> = ({
  topic,
  userCompletedProblems,
  onProgressUpdate,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const { updateUserProgress } = useAuth();

  const completedCount = topic.problems.filter((problem) =>
    userCompletedProblems.includes(problem._id)
  ).length;

  const progressPercentage = (completedCount / topic.problems.length) * 100;

  const handleToggleProblem = async (problemId: string) => {
    setIsUpdating(problemId);

    try {
      const response = await apiService.toggleProblemProgress(problemId);

      // Update local state immediately for smooth UX
      const updatedCompletedProblems = response.completedProblems;
      updateUserProgress(updatedCompletedProblems);
      onProgressUpdate(updatedCompletedProblems);
    } catch (error) {
      console.error("Error toggling problem progress:", error);
      // You could add a toast notification here for better UX
    } finally {
      setIsUpdating(null);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden mb-4 transition-all duration-300 hover:bg-white/10">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-all duration-200"
      >
        <div className="flex items-center space-x-4">
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-purple-400 transition-transform duration-200" />
          ) : (
            <ChevronRight className="w-5 h-5 text-purple-400 transition-transform duration-200" />
          )}
          <div>
            <h3 className="text-xl font-semibold text-white">
              {topic.topicName}
            </h3>
            <p className="text-sm text-gray-400">
              {completedCount}/{topic.problems.length} completed
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="text-sm font-medium text-gray-300">
            {Math.round(progressPercentage)}%
          </span>
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isExpanded ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="px-6 pb-6">
          <div className="bg-black/20 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Problem
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Resources
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {topic.problems.map((problem) => (
                  <ProblemRow
                    key={problem._id}
                    problem={problem}
                    isCompleted={userCompletedProblems.includes(problem._id)}
                    onToggle={() => handleToggleProblem(problem._id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicAccordion;
