import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-500 py-12 text-center border-t border-stone-800">
      <div className="mb-4">
        <h3 className="text-white serif text-xl font-bold">栾川红了</h3>
        <p className="text-sm mt-2">2025 年度专项合作结案报告</p>
      </div>
      <div className="text-xs max-w-lg mx-auto leading-loose px-4">
        本报告由“女娲团队”智库出品。<br/>
        不仅是总结，更是对中国县域文旅未来的深度思考。
      </div>
      <div className="mt-8 text-xs text-stone-700">
        © 2025 Luanchuan Tourism. All Rights Reserved.
      </div>
    </footer>
  );
};