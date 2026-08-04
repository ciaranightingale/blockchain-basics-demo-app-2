import { Lock, X, AlertCircle } from 'lucide-react';

interface Challenge {
  id: number;
  title: string;
  failureReason: string;
  failureMessage: string;
}

interface FailureModalProps {
  challenge: Challenge;
  onClose: () => void;
  renderMessageWithLinks: (message: string) => React.ReactNode;
}

const FailureModal = ({ challenge, onClose, renderMessageWithLinks }: FailureModalProps) => {
  const getBlockchainSolution = (challengeId: number) => {
    const solutions: Record<number, string> = {
      1: "This transaction would be completed in minutes, 24/7, without geographic restrictions or intermediary approval.",
      2: "This transaction would be completed in minutes, 24/7, without geographic restrictions or intermediary approval.",
      3: "This transaction would be completed in minutes, 24/7, without geographic restrictions or intermediary approval.",
      4: "This payment would be completed instantly, outside banking hours, enabling global freelancer payments 24/7.",
      5: "Smart contracts enable trustless escrow - funds are automatically released when both parties fulfill conditions, with no fees or delays.",
      6: "Smart contracts automatically execute payouts when conditions are met (flight delay data from oracles), eliminating manual reviews and reducing claim denial rates to near zero.",
      7: "You control your own money without government withdrawal limits or banking restrictions. Your funds, your choice.",
      8: "Anonymous donations protect political donors from government surveillance and retaliation. Democracy thrives with financial privacy.",
    };

    return solutions[challengeId] || "Blockchain enables financial freedom without intermediary control or government restrictions.";
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-zinc-800 rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Lock size={24} className="text-red-600" />
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
              Transaction Failed
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle size={16} className="text-red-600" />
            <span className="font-medium text-red-600">
              {challenge.failureReason}
            </span>
          </div>
          <p className="text-zinc-600 dark:text-zinc-300 text-sm">
            {renderMessageWithLinks(challenge.failureMessage)}
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 <strong>With Blockchain:</strong> {getBlockchainSolution(challenge.id)}
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Continue Learning
        </button>
      </div>
    </div>
  );
};

export default FailureModal;
