import { CheckCircle, DollarSign, ChevronLeft, ChevronRight } from 'lucide-react';

interface Recipient {
  name: string;
  location: string;
  type: 'person' | 'charity' | 'business';
}

interface Challenge {
  id: number;
  title: string;
  description: string;
  scenario: string;
  recipient: Recipient;
  amount: string;
  failureReason: string;
  failureMessage: string;
  completed: boolean;
}

interface ChallengeCardProps {
  challenge: Challenge;
  currentIndex: number;
  totalChallenges: number;
  isProcessing: boolean;
  onAttemptTransfer: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onNavigate: (index: number) => void;
  getColorClass: (index: number) => string;
  getIcon: (type: string) => string;
  challenges: Challenge[];
}

const ChallengeCard = ({
  challenge,
  currentIndex,
  totalChallenges,
  isProcessing,
  onAttemptTransfer,
  onPrevious,
  onNext,
  onNavigate,
  getColorClass,
  getIcon,
  challenges
}: ChallengeCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Challenge Header */}
      <div className={`${getColorClass(currentIndex)} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{challenge.title}</h3>
          {challenge.completed && (
            <CheckCircle size={20} className="text-white" />
          )}
        </div>
      </div>

      {/* Challenge Content */}
      <div className="p-6">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {challenge.description}
        </p>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-700 dark:text-gray-300 italic">
            {challenge.scenario}
          </p>
        </div>

        {/* Recipient Info */}
        <div className="flex items-center space-x-3 mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <span className="text-2xl">{getIcon(challenge.recipient.type)}</span>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {challenge.recipient.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {challenge.recipient.location}
            </p>
          </div>
        </div>

        {/* Amount and Action */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <DollarSign size={20} className="text-green-600" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              {challenge.amount}
            </span>
          </div>

          <button
            onClick={onAttemptTransfer}
            disabled={isProcessing || challenge.completed}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              challenge.completed
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : isProcessing
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {challenge.completed
              ? 'Attempted'
              : isProcessing
              ? 'Processing...'
              : challenge.id === 7 ? 'Withdraw Money' : 'Send Money'
            }
          </button>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-600">
          <button
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              currentIndex === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>

          <div className="flex space-x-2">
            {challenges.map((_, index) => (
              <button
                key={index}
                onClick={() => onNavigate(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-blue-600'
                    : challenges[index].completed
                    ? 'bg-green-500'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>

          <button
            onClick={onNext}
            disabled={currentIndex === totalChallenges - 1 || !challenge.completed}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              currentIndex === totalChallenges - 1 || !challenge.completed
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChallengeCard;
