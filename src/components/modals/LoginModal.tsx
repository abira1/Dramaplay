import React, { useState } from 'react';
interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  if (!isOpen) return null;
  const handleLogin = () => {
    if (email && name && password) {
      alert(`Welcome ${name}! Login successful (demo)`);
      onClose();
    } else {
      alert('Please fill all fields');
    }
  };
  return (
    <div className="fixed inset-0 bg-black/90 flex justify-center items-center z-[8000] p-4">
      <div className="bg-[var(--secondary-bg)] w-full max-w-[350px] md:max-w-[400px] p-6 md:p-8 rounded-2xl mx-auto">
        <h3 className="text-center mb-5 text-[var(--theme-color)] text-xl font-bold">
          Sign In
        </h3>
        <input
          type="email"
          placeholder="Gmail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 bg-[#1a1a1a] border border-[#333] rounded-lg text-white text-sm focus:border-[var(--theme-color)] focus:outline-none" />

        <input
          type="text"
          placeholder="Display Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 bg-[#1a1a1a] border border-[#333] rounded-lg text-white text-sm focus:border-[var(--theme-color)] focus:outline-none" />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 bg-[#1a1a1a] border border-[#333] rounded-lg text-white text-sm focus:border-[var(--theme-color)] focus:outline-none" />

        <button
          onClick={handleLogin}
          className="w-full p-3 bg-[var(--theme-color)] text-black border-none rounded-lg font-semibold cursor-pointer mb-2.5 text-sm">

          Sign In
        </button>
        <button
          onClick={onClose}
          className="w-full p-3 bg-[#333] text-white border-none rounded-lg cursor-pointer text-sm">

          Cancel
        </button>
      </div>
    </div>);

}