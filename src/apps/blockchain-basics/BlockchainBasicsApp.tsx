import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Challenge } from './types';
import { challenges } from './challenges';
import ChallengeCard from './components/ChallengeCard';
import FailureModal from './components/FailureModal';
import CompletionScreen from './components/CompletionScreen';
import { renderMessageWithLinks } from './utils/linkRenderer';

const WhyBlockchainApp: React.FC = () => {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState<number>(0);
  const [challengeStates, setChallengeStates] = useState<Challenge[]>(challenges);
  const [showFailureModal, setShowFailureModal] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [processingChallenges, setProcessingChallenges] = useState<Set<number>>(new Set());

  const completedChallenges = challengeStates.filter(c => c.completed).length;
  const totalChallenges = challengeStates.length;
  const currentChallenge = challengeStates[currentChallengeIndex];

  const handleNextChallenge = () => {
    if (currentChallengeIndex < challengeStates.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
    }
  };

  const handlePrevChallenge = () => {
    if (currentChallengeIndex > 0) {
      setCurrentChallengeIndex(currentChallengeIndex - 1);
    }
  };

  const handleAttemptTransfer = (challenge: Challenge) => {
    setProcessingChallenges(prev => new Set(prev).add(challenge.id));
    
    // Simulate processing time
    setTimeout(() => {
      setProcessingChallenges(prev => {
        const newSet = new Set(prev);
        newSet.delete(challenge.id);
        return newSet;
      });
      setSelectedChallenge(challenge);
      setShowFailureModal(true);
      
      // Mark challenge as completed (attempted)
      setChallengeStates(prev =>
        prev.map(c => c.id === challenge.id ? { ...c, completed: true } : c)
      );
    }, 2000);
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'person': return '👤';
      case 'charity': return '🏥';
      case 'business': return '🏢';
      default: return '💼';
    }
  };

  const getColorForChallenge = (index: number) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-red-500'];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-800 shadow-sm border-b border-zinc-200 dark:border-zinc-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft size={20} />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Title and Introduction */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Why Blockchain
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300 max-w-3xl mx-auto">
            Experience the real-world problems with traditional financial systems. 
            Try to complete these everyday transactions and discover why blockchain technology matters.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Progress</span>
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Challenge {currentChallengeIndex + 1} of {totalChallenges}
            </span>
          </div>
          <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentChallengeIndex + 1) / totalChallenges) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Completion Screen or Current Challenge */}
        {completedChallenges === totalChallenges ? (
          <CompletionScreen challenges={challengeStates} />
        ) : (
          <div className="max-w-2xl mx-auto">
            <ChallengeCard
              challenge={currentChallenge}
              currentIndex={currentChallengeIndex}
              totalChallenges={totalChallenges}
              isProcessing={processingChallenges.has(currentChallenge.id)}
              onAttemptTransfer={() => handleAttemptTransfer(currentChallenge)}
              onPrevious={handlePrevChallenge}
              onNext={handleNextChallenge}
              onNavigate={setCurrentChallengeIndex}
              getColorClass={getColorForChallenge}
              getIcon={getIconForType}
              challenges={challengeStates}
            />
          </div>
        )}

        {/* Failure Modal */}
        {showFailureModal && selectedChallenge && (
          <FailureModal
            challenge={selectedChallenge}
            onClose={() => setShowFailureModal(false)}
            renderMessageWithLinks={renderMessageWithLinks}
          />
        )}
      </div>
    </div>
  );
};

export default WhyBlockchainApp;
