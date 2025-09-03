import React from "react";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Play,
  BookOpen,
} from "lucide-react";
import { Problem } from "../types";

interface ProblemRowProps {
  problem: Problem;
  isCompleted: boolean;
  onToggle: () => void;
}

const ProblemRow: React.FC<ProblemRowProps> = ({
  problem,
  isCompleted,
  onToggle,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-400 bg-green-500/10 border-green-500/20";
      case "Medium":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      case "Hard":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      default:
        return "text-gray-400 bg-gray-500/10 border-gray-500/20";
    }
  };

  return (
    <tr className="group hover:bg-white/5 transition-all duration-200">
      <td className="px-6 py-4">
        <button
          onClick={onToggle}
          type="button"
          className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-gray-500 hover:border-purple-400 transition-all duration-200 group-hover:scale-110"
        >
          {isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-green-400" />
          ) : (
            <Circle className="w-6 h-6 text-gray-500" />
          )}
        </button>
      </td>
      <td className="px-6 py-4">
        <span
          className={`font-medium transition-all duration-200 ${
            isCompleted ? "text-green-300 line-through" : "text-white"
          }`}
        >
          {problem.title}
        </span>
      </td>
      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(
            problem.difficulty
          )}`}
        >
          {problem.difficulty}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex space-x-3">
          <a
            href={problem.youtubeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-red-400 hover:text-red-300 transition-colors duration-200"
            title="Watch explanation"
          >
            <Play className="w-4 h-4" />
          </a>
          <a
            href={problem.practiceLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200"
            title="Practice problem"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={problem.articleLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors duration-200"
            title="Read article"
          >
            <BookOpen className="w-4 h-4" />
          </a>
        </div>
      </td>
    </tr>
  );
};

export default ProblemRow;
