'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import { setApiKey, hasApiKey, removeApiKey } from '@/lib/aiService';

export default function AISettings() {
  const { dispatch } = useGame();
  const [key, setKey] = useState('');
  const [hasKey, setHasKey] = useState(() => hasApiKey());
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (key.trim()) {
      setApiKey(key.trim());
      setHasKey(true);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  function handleRemove() {
    removeApiKey();
    setHasKey(false);
    setKey('');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-indigo-50 to-blue-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'dashboard' })}
          className="mb-4 text-gray-500 hover:text-gray-700 font-medium flex items-center gap-1"
        >
          ← Back
        </motion.button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-3xl shadow-xl p-6"
        >
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🤖</div>
            <h2 className="text-2xl font-extrabold text-gray-800">AI Mode Setup</h2>
            <p className="text-sm text-gray-500 mt-1">
              Connect to AI for unlimited, personalized STEM questions
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <h3 className="font-bold text-purple-800 text-sm mb-2">How AI Mode Works</h3>
              <ul className="space-y-1 text-xs text-purple-700">
                <li>• AI generates unique questions based on your child&apos;s age</li>
                <li>• Questions are tailored to the selected STEM category</li>
                <li>• Provides personalized explanations and fun facts</li>
                <li>• Infinite variety for daily practice</li>
              </ul>
            </div>

            <div className={`rounded-xl p-4 border-2 ${hasKey ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${hasKey ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className={`font-bold text-sm ${hasKey ? 'text-green-700' : 'text-gray-600'}`}>
                  {hasKey ? 'AI Connected' : 'AI Not Connected'}
                </span>
              </div>
              {hasKey ? (
                <p className="text-xs text-green-600">Your API key is saved. AI Mode is ready to use!</p>
              ) : (
                <p className="text-xs text-gray-500">Enter an OpenAI API key to enable AI-powered questions.</p>
              )}
            </div>

            {!hasKey && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">OpenAI API Key</label>
                  <input
                    type="password"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Your key is stored locally on this device only.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  disabled={!key.trim()}
                  className={`w-full py-3 rounded-2xl font-bold transition-all ${
                    key.trim()
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {saved ? '✓ Saved!' : 'Save API Key'}
                </motion.button>
              </>
            )}

            {hasKey && (
              <button
                onClick={handleRemove}
                className="w-full py-2 bg-red-100 text-red-600 rounded-xl font-medium text-sm hover:bg-red-200 transition-colors"
              >
                Remove API Key
              </button>
            )}

            <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
              <h3 className="font-bold text-yellow-800 text-sm mb-1">📝 Note</h3>
              <p className="text-xs text-yellow-700">
                AI Mode is optional. Normal Mode provides hundreds of expertly curated questions
                and works without any API key. You can always use Normal Mode for free!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
