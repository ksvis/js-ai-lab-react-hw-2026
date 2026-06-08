import { memo } from 'react';
const FeedbackPanel = memo(({ mentee }) => {
  console.log('FeedbackPanel rendered:', mentee.name);
  return (
    <div className="border border-gray-200 rounded-xl p-5 bg-white mt-2 animate-slideDown mb-8 shadow-md">

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-900 flex items-center justify-center text-sm font-medium shrink-0">
          {mentee.initials}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900 m-0">{mentee.name}</p>
          <p className="text-xs text-gray-500 m-0">{mentee.track}</p>
        </div>
      </div>

      <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Latest feedback</p>

      <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-3">
        {mentee.feedback ?? 'No feedback yet.'}
      </p>

    </div>
  );
});

export default FeedbackPanel;