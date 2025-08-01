import React, { useState } from 'react';
import { Calendar, Eye, Edit, Clock, CheckCircle, XCircle, AlertCircle, User, PlusCircle } from 'lucide-react';

interface MyReport {
  id: string;
  studentName: string;
  title: string;
  content: string;
  images: string[];
  status: 'draft' | 'submitted' | 'approved' | 'published' | 'revision_requested';
  submittedAt?: Date;
  teacherComment?: string;
  revisionNote?: string;
}

interface MyReportsProps {
  onNavigate: (tab: string) => void;
  refreshTrigger?: number;
}

const MyReports: React.FC<MyReportsProps> = ({ onNavigate, refreshTrigger }) => {
  const [reports, setReports] = useState<MyReport[]>([
    {
      id: '1',
      studentName: '田中太郎',
      title: 'フォアハンドとバックハンドの基礎練習',
      content: '今日はフォアハンドとバックハンドの基礎練習からスタートしました。ラケットの握り方から始まり、正しいスイングフォームを意識して取り組みました。先輩たちからのアドバイスもあり、だんだんボールを正確に打てるようになってきました。基礎練習の大切さを実感した一日でした。',
      images: ['https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg', 'https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg'],
      status: 'published',
      submittedAt: new Date('2024-01-15'),
      teacherComment: 'フォームが安定してきています。基礎がしっかりしてきているので、この調子で頑張ってください。'
    },
    {
      id: '2',
      studentName: '田中太郎',
      title: 'サーブ練習とフットワーク',
      content: '今日はサーブ練習とフットワークを中心に行いました。サーブではトスの高さとタイミングを意識して練習しました。フットワークでは素早い切り返しと正確なポジショニングを学びました。きつかったですが、チームメイトと励まし合いながら頑張れました。',
      images: ['https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg'],
      status: 'submitted',
      submittedAt: new Date('2024-01-16')
    },
    {
      id: '3',
      studentName: '田中太郎',
      title: 'ボレー練習',
      content: '今日はネット前でのボレー練習を重点的に行いました。コーチから教わったラケット面の作り方とコンパクトなスイングを意識して練習しました。最初はなかなかうまくいきませんでしたが、繰り返し練習することで少しずつコツを掴むことができました。',
      images: [],
      status: 'draft'
    },
    {
      id: '4',
      studentName: '佐藤花子',
      title: 'ラリー練習とゲーム形式',
      content: 'ラリー練習では正確性と継続性を重視して取り組みました。ゲーム形式の練習では実戦的な戦術を意識しました。相手の動きを読んでコートの空いているところを狙う技術も少しずつ身についてきていると感じます。',
      images: ['https://images.pexels.com/photos/1405354/pexels-photo-1405354.jpeg'],
      status: 'published',
      submittedAt: new Date('2024-01-14'),
      teacherComment: '戦術的な思考が向上しています。'
    },
    {
      id: '5',
      studentName: '山田健太',
      title: 'テニス専用体力トレーニング',
      content: '今日はテニスに必要な体力向上のためのメニューを中心に行いました。ラダートレーニング、サイドステップ、ダッシュなど、コート上での動きを意識したトレーニングを行いました。きつかったですが、テニスに必要な瞬発力がついてきているのを実感できます。',
      images: ['https://images.pexels.com/photos/1405361/pexels-photo-1405361.jpeg'],
      status: 'published',
      submittedAt: new Date('2024-01-13'),
      teacherComment: 'フットワークの向上が試合でも活かされています。'
    },
    {
      id: '6',
      studentName: '鈴木美咲',
      title: 'スマッシュ練習',
      content: 'スマッシュ技術の向上を目指して集中的に練習しました。高いボールに対するポジショニングとタイミングを意識しました。まだまだ改善の余地がありますが、少しずつ力強いスマッシュが打てるようになってきたと思います。',
      images: ['https://images.pexels.com/photos/1405356/pexels-photo-1405356.jpeg'],
      status: 'published',
      submittedAt: new Date('2024-01-12'),
      teacherComment: 'スマッシュのフォームが安定してきています。'
    }
  ]);

  const [selectedReport, setSelectedReport] = useState<MyReport | null>(null);

  // リフレッシュトリガーが変更されたときにレポートを更新
  React.useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      // 実際の実装では、ここでAPIからデータを再取得する
      // 今回はモックデータを更新してステータス変更をシミュレート
      const updatedReports = reports.map(report => {
        // 最新の提出されたレポートのステータスを更新
        if (report.id === '2' && report.status === 'draft') {
          return { ...report, status: 'submitted' as const, submittedAt: new Date() };
        }
        return report;
      });
      setReports(updatedReports);
    }
  }, [refreshTrigger]);

  const handleEditReport = (report: MyReport) => {
    // 編集画面に遷移（実際の実装では編集データを渡す）
    onNavigate('create');
  };

  const handleViewReport = (report: MyReport) => {
    setSelectedReport(report);
  };

  if (selectedReport) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedReport.title}</h2>
                <div className="flex items-center text-gray-600 mt-1">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{selectedReport.studentName}</span>
                </div>
                <div className="flex items-center text-gray-600 mt-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>
                    {selectedReport.submittedAt?.toLocaleDateString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      weekday: 'short'
                    })}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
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
                      className="w-full h-64 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity duration-200"
                      onClick={() => window.open(image, '_blank')}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="mb-6">
              <div className="flex items-center text-sm font-medium text-gray-700 mb-3">
                <Edit className="h-4 w-4 mr-1 text-blue-500" />
                ノート内容
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {selectedReport.content}
                </p>
              </div>
            </div>

            {/* Teacher Comment */}
            {selectedReport.teacherComment && (
              <div className="mb-6">
                <div className="flex items-center text-sm font-medium text-gray-700 mb-3">
                  <CheckCircle className="h-4 w-4 mr-1 text-orange-500" />
                  教員コメント
                </div>
                <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded">
                  <p className="text-gray-800 leading-relaxed">
                    {selectedReport.teacherComment}
                  </p>
                </div>
              </div>
            )}

            {/* Revision Note */}
            {selectedReport.revisionNote && (
              <div className="mb-6">
                <div className="flex items-center text-sm font-medium text-gray-700 mb-3">
                  <AlertCircle className="h-4 w-4 mr-1 text-red-500" />
                  修正依頼
                </div>
                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                  <p className="text-gray-800 leading-relaxed">
                    {selectedReport.revisionNote}
                  </p>
                </div>
              </div>
            )}

            {/* Action Button */}
            <div className="flex justify-end">
              {(selectedReport.status === 'draft' || selectedReport.status === 'revision_requested') && (
                <button
                  onClick={() => handleEditReport(selectedReport)}
                  className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200"
                >
                  編集する
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <Edit className="h-4 w-4 text-gray-500" />;
      case 'submitted':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'published':
        return <Eye className="h-4 w-4 text-orange-500" />;
      case 'revision_requested':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <XCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft':
        return '下書き';
      case 'submitted':
        return '承認待ち';
      case 'approved':
        return '承認済み';
      case 'published':
        return '配信済み';
      case 'revision_requested':
        return '修正依頼';
      default:
        return '不明';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'submitted':
        return 'bg-blue-100 text-blue-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'published':
        return 'bg-orange-100 text-orange-800';
      case 'revision_requested':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">過去のチームノート一覧</h2>
        <p className="text-gray-600 mt-2">部員の皆さんが過去に作成したチームノートを確認しましょう！</p>
      </div>

      {/* 新規チームノート作成ボタン */}
      <div className="mb-8">
        <button
          onClick={() => onNavigate('create')}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 px-6 rounded-lg shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-3 text-lg font-semibold"
        >
          <PlusCircle className="h-6 w-6" />
          <span>新規チームノートを作成</span>
        </button>
      </div>
      <div className="grid gap-6">
        {reports.map((report) => (
          <div key={report.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                    <span className="text-sm text-gray-600">作成者：{report.studentName}</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                      {getStatusIcon(report.status)}
                      <span className="ml-1">{getStatusText(report.status)}</span>
                    </span>
                  </div>
                  
                  {report.submittedAt && (
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <Calendar className="h-4 w-4 mr-1" />
                      {report.submittedAt.toLocaleDateString('ja-JP', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        weekday: 'short'
                      })}
                    </div>
                  )}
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

                {/* Content */}
                <div className={report.images.length > 0 ? 'md:col-span-2' : 'md:col-span-3'}>
                  <p className="text-gray-700 text-sm line-clamp-3 mb-3">
                    {report.content}
                  </p>
                  
                  {report.teacherComment && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                      <p className="text-sm text-blue-800">
                        <span className="font-medium">教員コメント: </span>
                        {report.teacherComment}
                      </p>
                    </div>
                  )}

                  {report.revisionNote && (
                    <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded mt-2">
                      <p className="text-sm text-red-800">
                        <span className="font-medium">修正依頼: </span>
                        {report.revisionNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end mt-4 pt-4 border-t border-gray-200">
                {(report.status === 'draft' || report.status === 'revision_requested') && report.studentName === '田中太郎' ? (
                  <button 
                    onClick={() => handleEditReport(report)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200"
                  >
                    編集する
                  </button>
                ) : (
                  <button 
                    onClick={() => handleViewReport(report)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <Eye className="h-4 w-4" />
                    <span>詳細を見る</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyReports;