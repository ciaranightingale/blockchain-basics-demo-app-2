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
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalChallenges - 1;

  const dots = (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {challenges.map((_, index) => (
        <button
          key={index}
          onClick={() => onNavigate(index)}
          aria-label={`Go to challenge ${index + 1}`}
          className={`h-2.5 w-2.5 rounded-full transition-all ${
            index === currentIndex
              ? 'bg-blue-600 ring-2 ring-blue-600/30'
              : challenges[index].completed
              ? 'bg-emerald-500'
              : 'bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-600 dark:hover:bg-zinc-500'
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
      {/* Challenge Header */}
      <div className={`${getColorClass(currentIndex)} p-4 text-white`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">{challenge.title}</h3>
          {challenge.completed && (
            <CheckCircle size={20} className="shrink-0 text-white" />
          )}
        </div>
      </div>

      {/* Challenge Content */}
      <div className="p-5 sm:p-6">
        <p className="mb-4 text-zinc-600 dark:text-zinc-300">
          {challenge.description}
        </p>

        <div className="mb-4 rounded-lg bg-zinc-50 p-4 dark:bg-white/5">
          <p className="text-sm italic text-zinc-700 dark:text-zinc-300">
            {challenge.scenario}
          </p>
        </div>

        {/* Recipient Info */}
        <div className="mb-4 flex items-center gap-3 rounded-lg bg-blue-50 p-3 dark:bg-blue-500/10">
          <span className="text-2xl">{getIcon(challenge.recipient.type)}</span>
          <div>
            <p className="font-medium text-zinc-900 dark:text-white">
              {challenge.recipient.name}
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {challenge.recipient.location}
            </p>
          </div>
        </div>

        {/* Amount and Action */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <DollarSign size={20} className="text-emerald-600 dark:text-emerald-400" />
            <span className="text-xl font-bold text-zinc-900 dark:text-white">
              {challenge.amount}
            </span>
          </div>

          <button
            onClick={onAttemptTransfer}
            disabled={isProcessing || challenge.completed}
            className={`rounded-lg px-6 py-2 font-medium transition-all ${
              challenge.completed
                ? 'cursor-not-allowed bg-zinc-200 text-zinc-500 dark:bg-white/5 dark:text-zinc-500'
                : isProcessing
                ? 'cursor-not-allowed bg-zinc-400 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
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
        <div className="space-y-4 border-t border-zinc-200 pt-4 dark:border-white/10">
          <div className="flex justify-center">{dots}</div>

          <div className="flex items-center gap-3">
            <button
              onClick={onPrevious}
              disabled={isFirst}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 font-medium transition-all ${
                isFirst
                  ? 'cursor-not-allowed bg-zinc-100 text-zinc-400 dark:bg-white/5 dark:text-zinc-600'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-white/10 dark:text-zinc-200 dark:hover:bg-white/20'
              }`}
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <button
              onClick={onNext}
              disabled={isLast || !challenge.completed}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 font-medium transition-all ${
                isLast || !challenge.completed
                  ? 'cursor-not-allowed bg-zinc-100 text-zinc-400 dark:bg-white/5 dark:text-zinc-600'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeCard;
