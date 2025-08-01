import React, { useState } from 'react';
import { User, Calendar, MessageSquare, CheckCircle, XCircle, Edit, Clock } from 'lucide-react';

interface PendingReport {
  id: string;
  studentName: string;
  title: string;
  content: string;
  images: string[];
  submittedAt: Date;
}

const PendingReports: React.FC = () => {
  const [reports] = useState<PendingReport[]>([
    {
      id: '1',
      studentName: '田中太郎',
      title: 'サーブ練習とフットワーク',
      content: '今日はサーブ練習とフットワークを中心に行いました。サーブではトスの高さとタイミングを意識して練習しました。フットワークでは素早い切り返しと正確なポジショニングを学びました。きつかったですが、チームメイトと励まし合いながら頑張れました。',
      images: ['https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg', 'https://images.pexels.com/photos/1405355/pexels-photo-1405355.jpeg'],
      submittedAt: new Date('2024-01-16T14:30:00')
    },
    {
      id: '2',
      studentName: '佐藤花子',
      title: 'ボレー練習',
      content: '今日はネット前でのボレー練習を重点的に行いました。コーチから教わったラケット面の作り方とコンパクトなスイングを意識して練習しました。最初はなかなかうまくいきませんでしたが、繰り返し練習することで少しずつコツを掴むことができました。',
      images: ['https://images.pexels.com/photos/1405355/pexels-photo-1405355.jpeg'],
      submittedAt: new Date('2024-01-16T15:45:00')
    }
  ]);

  const [selectedReport, setSelectedReport] = useState<PendingReport | null>(null);
  const [editedContent, setEditedContent] = useState('');
  const [teacherComment, setTeacherComment] = useState('');
  const [revisionNote, setRevisionNote] = useState('');
  const [showRevisionModal, setShowRevisionModal] = useState(false);

  const handleReportClick = (report: PendingReport) => {
    setSelectedReport(report);
    setEditedContent(report.content);
    setTeacherComment('');
    setRevisionNote('');
  };

  const handleApproveAndPublish = () => {
    if (selectedReport) {
      // 実際の承認処理をシミュレート
      const confirmApproval = window.confirm(
        `${selectedReport.studentName}のチームノート「${selectedReport.title}」を承認し、保護者に配信しますか？`
      );
      
      if (confirmApproval) {
        alert(`${selectedReport.studentName}のチームノートを承認し、保護者に配信しました。`);
        // レポート一覧を更新（実際の実装では状態管理を行う）
        setSelectedReport(null);
      }
    }
  };

  const handleRequestRevision = () => {
    if (selectedReport && revisionNote.trim()) {
      const confirmRevision = window.confirm(
        `${selectedReport.studentName}に修正依頼を送信しますか？`
      );
      
      if (confirmRevision) {
        alert(`${selectedReport.studentName}に修正依頼を送信しました。`);
        setSelectedReport(null);
        setShowRevisionModal(false);
        setRevisionNote('');
      }
    }
  };

  const handleSaveChanges = () => {
    if (selectedReport) {
      const confirmSave = window.confirm('変更内容を保存しますか？');
      
      if (confirmSave) {
        alert('変更内容を保存しました。');
        // 実際の実装では編集内容を保存
      }
    }
  };

  const handlePreviewReport = () => {
    if (selectedReport) {
      alert('プレビュー機能（実装予定）');
    }
  };

  const handleBackToList = () => {
      setSelectedReport(null);
  };

  if (selectedReport) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedReport.title}</h2>
                <div className="flex items-center text-gray-600 mt-2">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{selectedReport.studentName}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>
                    {selectedReport.submittedAt.toLocaleDateString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
              <button
                onClick={handleBackToList}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                ← 一覧に戻る
              </button>
            </div>

            {/* Images */}
            {selectedReport.images.length > 0 && (
              <div className="mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedReport.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Report image ${index + 1}`}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Editable Content */}
            <div className="mb-6">
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 mr-1" />
                生徒が作成したチームノート内容
              </label>
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p className="text-sm text-gray-500 mt-1">内容を編集できます（写真の変更はできません）</p>
            </div>

            {/* Teacher Comment */}
            <div className="mb-6">
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <MessageSquare className="h-4 w-4 mr-1" />
                教員コメント（任意）
              </label>
              <textarea
                value={teacherComment}
                onChange={(e) => setTeacherComment(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="保護者向けの補足コメントがあれば記入してください"
              />
              <div className="text-sm text-gray-500 mt-1">
                {teacherComment.length}/500文字
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="flex gap-3">
                <button
                  onClick={handleSaveChanges}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  変更を保存
                </button>
                <button
                  onClick={handlePreviewReport}
                  className="px-4 py-2 border border-blue-300 text-blue-700 rounded-md hover:bg-blue-50 transition-colors duration-200"
                >
                  プレビュー
                </button>
              </div>
              <div className="flex gap-3">
              <button
                onClick={() => setShowRevisionModal(true)}
                className="px-6 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50 transition-colors duration-200 flex items-center justify-center"
              >
                <XCircle className="h-4 w-4 mr-2" />
                修正依頼
              </button>
              <button
                onClick={handleApproveAndPublish}
                className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 flex items-center justify-center"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                承認・保護者へ配信
              </button>
              </div>
            </div>
          </div>
        </div>

        {/* Revision Modal */}
        {showRevisionModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">修正依頼</h3>
              <textarea
                value={revisionNote}
                onChange={(e) => setRevisionNote(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="修正してほしい内容を具体的に記入してください"
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setShowRevisionModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  キャンセル
                </button>
                <button
                  onClick={handleRequestRevision}
                  disabled={!revisionNote.trim()}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200 disabled:opacity-50"
                >
                  送信
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">承認待ちチームノート</h2>
        <p className="text-gray-600 mt-2">生徒から提出されたチームノートを承認して保護者へ配信、または修正依頼を行えます。</p>
      </div>

      <div className="grid gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            onClick={() => handleReportClick(report)}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <Clock className="h-3 w-3 mr-1" />
                      承認待ち
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <User className="h-4 w-4 mr-1" />
                    <span className="mr-4">{report.studentName}</span>
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>
                      {report.submittedAt.toLocaleDateString('ja-JP', {
                        month: 'long',
                        day: 'numeric',
                        weekday: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {/* Images */}
                {report.images.length > 0 && (
                  <div className="md:col-span-1">
                    <div className="grid grid-cols-2 gap-2">
                      {report.images.slice(0, 2).map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Report image ${index + 1}`}
                          className="w-full h-24 object-cover rounded-md"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Content Preview */}
                <div className={report.images.length > 0 ? 'md:col-span-2' : 'md:col-span-3'}>
                  <p className="text-gray-700 text-sm line-clamp-3">
                    {report.content}
                  </p>
                </div>
              </div>

              <div className="flex justify-end mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center text-sm text-orange-600">
                  <Edit className="h-4 w-4 mr-1" />
                  詳細を確認
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PendingReports;