import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Challenge {
  id: number;
  title: string;
  failureReason: string;
  completed: boolean;
}

interface CompletionScreenProps {
  challenges: Challenge[];
}

const CompletionScreen = ({ challenges }: CompletionScreenProps) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center py-16">
        <CheckCircle size={80} className="text-green-600 mx-auto mb-8" />
        <h2 className="text-4xl font-bold text-green-900 dark:text-green-100 mb-6">
          Congratulations! 🎉
        </h2>
        <h3 className="text-2xl font-semibold text-zinc-800 dark:text-white mb-4">
          All Challenges Completed!
        </h3>
        <p className="text-lg text-zinc-600 dark:text-zinc-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          You've experienced the limitations of traditional financial systems first-hand.
          Blockchain technology solves these problems by enabling peer-to-peer transactions
          without geographic restrictions, banking hours, or centralized control.
        </p>

        {/* Challenge Summary */}
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-8 mb-12">
          <h4 className="text-xl font-semibold text-zinc-800 dark:text-white mb-6">Challenges You Overcame:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-zinc-800 dark:text-white">{challenge.title}</div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">{challenge.failureReason}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8">
          <h4 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-4">Ready to Learn More?</h4>
          <p className="text-blue-700 dark:text-blue-400 mb-6">
            Explore our other demos to dive deeper into blockchain technology:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="https://updraft.cyfrin.io/"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium w-full"
            >
              Updraft
            </Link>
            <Link
              to="/blockchain"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium w-full"
            >
              Proof of Stake Demo
            </Link>
            <Link
              to="/crypto"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium w-full"
            >
              Crypto Demo
            </Link>
            <Link
              to="/ecdsa"
              className="bg-zinc-600 text-white px-6 py-3 rounded-lg hover:bg-zinc-700 transition-colors font-medium w-full"
            >
              Signatures Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionScreen;
