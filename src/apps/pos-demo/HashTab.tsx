interface HashProps {
  currentTab: string;
  hashData: string;
  computedHash: string;
  setHashData: (data: string) => void;
}

const HashTab = ({ currentTab, hashData, computedHash, setHashData }: HashProps) => {
  return (
    <>
        {currentTab === 'hash' && (
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-zinc-800 dark:text-white mb-2">Keccak256 Hashing</h2>
                <p className="text-zinc-600 dark:text-zinc-300">Hash a string using Ethereum's keccak256 hash</p>
            </div>
                <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-md p-6 border dark:border-zinc-700">
                <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Data:
                    </label>
                    <textarea
                    value={hashData}
                    onChange={(e) => setHashData(e.target.value)}
                    className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white"
                    rows={4}
                    placeholder="Enter data to hash..."
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Hash:
                    </label>
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-600 border dark:border-zinc-600 rounded-md font-mono text-sm break-all text-zinc-900 dark:text-white">
                    {computedHash || ''}
                    </div>
                </div>
                </div>
            </div>
            </div>
        )}
     </>
)};

export default HashTab;