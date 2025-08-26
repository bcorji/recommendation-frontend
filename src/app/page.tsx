"use client";

import React, { useState } from 'react';
import { Share2, Mail, MessageSquare, Facebook, Twitter, Link, X } from 'lucide-react';

// Main component for the Recommendations Page
const RecommendationsPage = () => {
  // State for controlling the email modal visibility
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // State for the email modal form
  const [recipientEmail, setRecipientEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [serverMessage, setServerMessage] = useState({ type: '', text: '' });
  const [recommendationMessage, setRecommendationMessage] = useState(
    "Me across container skulls but. Feature ball that's staircase managing across exploratory requirements next looking. Bells people third low-hanging incentivize banner. 4-blocker whatever incentivization previous boy open best the support."
  );

  const openEmailModal = () => {
    setIsEmailModalOpen(true);
    setRecipientEmail('');
    setServerMessage({ type: '', text: '' });
    setRecommendationMessage(
      "Me across container skulls but. Feature ball that's staircase managing across exploratory requirements next looking. Bells people third low-hanging incentivize banner. 4-blocker whatever incentivization previous boy open best the support."
    );
  };
  const closeEmailModal = () => setIsEmailModalOpen(false);

  const recommendationLink = "https://educify.com/recommend/bekwa-undie";

  const copyLinkToClipboard = () => {
    navigator.clipboard.writeText(recommendationLink)
      .then(() => console.log("Link copied to clipboard!"))
      .catch(err => console.error('Failed to copy: ', err));
  };

  /**
   * Handles the submission of the recommendation email form.
   * It sends a POST request to the backend API.
   */
  const handleSendEmail = async () => {
    // Prevent sending if already loading or if email is empty
    if (isLoading || !recipientEmail) {
        setServerMessage({ type: 'error', text: 'Please enter a valid email address.' });
        return;
    }

    setIsLoading(true);
    setServerMessage({ type: '', text: '' });

    const messageBody = recommendationMessage;

    try {
      // The URL for your backend server.
      // Make sure your Express server is running on localhost:3001.
      const response = await fetch('http://localhost:3001/api/send-recommendation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: recipientEmail,
          message: messageBody,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setServerMessage({ type: 'success', text: data.message });
        setRecipientEmail(''); // Clear input on success
      } else {
        // Handle errors from the server (e.g., validation errors)
        setServerMessage({ type: 'error', text: data.message || 'An unknown error occurred.' });
      }
    } catch (error) {
      console.error('Network or other error:', error);
      setServerMessage({ type: 'error', text: 'Could not connect to the server. Please try again later.' });
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="bg-gray-50 font-sans text-gray-800 min-h-screen">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white p-6 hidden lg:block">
          <div className="text-2xl font-bold mb-10">educify</div>
          <nav>
            <ul>
              {['Dashboard', 'Classes', 'My listings', 'Messages & Requests', 'Workspace', 'Financials'].map(item => (
                <li key={item} className="mb-4">
                  <a href="#" className="flex items-center p-2 rounded-md hover:bg-gray-700 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
              <li className="mb-4">
                <a href="#" className="flex items-center p-2 rounded-md bg-gray-700 font-semibold">
                  My Account
                </a>
              </li>
            </ul>
          </nav>
          <div className="absolute bottom-4">
            <div className="flex items-center mb-4">
                <span>Available</span>
                <div className="ml-2 w-10 h-5 bg-green-500 rounded-full p-0.5 flex items-center">
                    <div className="w-4 h-4 bg-white rounded-full shadow-md transform transition-transform translate-x-5"></div>
                </div>
            </div>
            <a href="#" className="flex items-center p-2 rounded-md hover:bg-gray-700">Settings</a>
            <a href="#" className="flex items-center p-2 rounded-md text-red-500 hover:bg-gray-700">Log Out</a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-10">
          <header className="flex justify-between items-center mb-8">
            <div className="relative w-full max-w-md">
                <input type="search" placeholder="Search for anything" className="w-full p-3 pl-10 border rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <div className="flex items-center space-x-6">
                <button title="button" className="text-gray-500 hover:text-gray-800"><svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V5a2 2 0 10-4 0v.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.436L2 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg></button>
                <div className="flex items-center">
                    <img src="https://placehold.co/40x40/E2E8F0/4A5568?text=BU" alt="User Avatar" className="w-10 h-10 rounded-full" />
                    <div className="ml-3">
                        <p className="font-semibold">Bekwa Undie</p>
                        <p className="text-sm text-gray-500">Tutor</p>
                    </div>
                </div>
                 <button title="button" className="text-gray-500 hover:text-gray-800">
                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
            </div>
          </header>

          {/* Profile Navigation */}
          <nav className="flex border-b mb-8">
            {['My Profile', 'My Availability', 'Recommendations', 'Reviews', 'Notification'].map((item, index) => (
              <a key={item} href="#" className={`py-3 px-4 sm:px-6 text-sm sm:text-base font-medium ${item === 'Recommendations' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>
                {item}
              </a>
            ))}
             <a href="#" className="py-3 px-4 sm:px-6 text-sm sm:text-base font-medium text-gray-500 hover:text-gray-800 ml-auto">Become a student</a>
          </nav>

          {/* Recommendations Content */}
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md text-center flex flex-col items-center justify-center min-h-[50vh]">
            <h2 className="text-2xl font-bold mb-2">Hey Champ!</h2>
            <p className="text-gray-600 mb-6 max-w-md">It looks like you don't have any recommendations yet. But don't worry, you can always request for recommendations from your colleagues, friends and family.</p>
            
            <div className="border border-dashed border-gray-300 rounded-lg p-6 w-full max-w-lg mb-6">
              <p className="text-gray-600 mb-4">Ask for recommendations via:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={openEmailModal} className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold py-2 px-5 rounded-lg transition-colors">
                  <Mail size={20} /> Email
                </button>
                <button className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-5 rounded-lg transition-colors">
                  <MessageSquare size={20} /> WhatsApp
                </button>
                <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg transition-colors">
                  <Facebook size={20} /> Facebook
                </button>
                <button className="flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white font-semibold py-2 px-5 rounded-lg transition-colors">
                  <Twitter size={20} /> X (Twitter)
                </button>
              </div>
            </div>

            <p className="text-gray-600 mb-4">Or</p>

            <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-lg gap-4">
              <div className="flex-1 w-full bg-gray-100 border border-gray-300 text-gray-500 text-sm p-3 rounded-lg truncate">
                {recommendationLink}
              </div>
              <button onClick={copyLinkToClipboard} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                <Link size={20} /> Copy Link
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Email Modal */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-gray-100 opacity-70 pointer-events-none"></div>
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg relative z-10">
            <button title="button" onClick={closeEmailModal} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h3 className="text-xl font-bold mb-4">Get Recommendation via Email</h3>
            <textarea title="textarea"
              className="w-full min-h-[100px] border border-gray-300 rounded-lg p-3 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={recommendationMessage}
              onChange={(e) => setRecommendationMessage(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-sm text-gray-500 mb-4">Sample of customized message</p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <input 
                type="email" 
                placeholder="Input recipient email address" 
                className="flex-1 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                disabled={isLoading}
              />
              <button 
                onClick={handleSendEmail}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? 'Sending...' : 'Send email'}
              </button>
            </div>
            {/* Server Response Message */}
            {serverMessage.text && (
              <p className={`mt-4 text-sm text-center ${serverMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {serverMessage.text}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecommendationsPage;
