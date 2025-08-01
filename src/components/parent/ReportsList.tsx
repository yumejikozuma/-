import React, { useState } from 'react';
import { User, Calendar, MessageSquare, Eye } from 'lucide-react';

interface ParentReport {
  id: string;
  studentName: string;
  title: string;
  content: string;
  images: string[];
  teacherComment?: string;
  publishedAt: Date;
  isRead: boolean;
}

interface ReportsListProps {
  onNavigate?: (tab: string) => void;
  initialSelectedReportId?: string;
}

const ReportsList: React.FC<ReportsListProps> = ({ onNavigate, initialSelectedReportId }) => {
  const [reports, setReports] = useState<ParentReport[]>([
    {
      id: '1',
      studentName: '田中太郎',
      title: 'フォアハンドとバックハンドの基礎練習',
      content: '今日はフォアハンドとバックハンドの基礎練習からスタートしました。ラケットの握り方から始まり、正しいスイングフォームを意識して取り組みました。先輩たちからのアドバイスもあり、だんだんボールを正確に打てるようになってきました。基礎練習の大切さを実感した一日でした。',
      images: ['https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg', 'https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg'],
      teacherComment: 'フォームが安定してきています。基礎がしっかりしてきているので、この調子で頑張ってください。',
      publishedAt: new Date('2024-01-15T16:00:00'),
      isRead: true
    },
    {
      id: '2',
      studentName: '田中太郎',
      title: 'サーブ練習とフットワーク',
      content: '今日はサーブ練習とフットワークを中心に行いました。サーブではトスの高さとタイミングを意識して練習しました。フットワークでは素早い切り返しと正確なポジショニングを学びました。きつかったですが、チームメイトと励まし合いながら頑張れました。',
      images: ['https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg'],
      publishedAt: new Date('2024-01-16T17:30:00'),
      isRead: false
    },
    {
      id: '3',
      studentName: '田中太郎',
      title: 'ボレー練習',
      content: '今日はネット前でのボレー練習を重点的に行いました。コーチから教わったラケット面の作り方とコンパクトなスイングを意識して練習しました。最初はなかなかうまくいきませんでしたが、繰り返し練習することで少しずつコツを掴むことができました。',
      images: ['https://images.pexels.com/photos/1405355/pexels-photo-1405355.jpeg'],
      teacherComment: 'ボレーのタッチが良くなっています。この調子で頑張ってください。',
      publishedAt: new Date('2024-01-14T15:20:00'),
      isRead: true
    },
    {
      id: '4',
      studentName: '田中太郎',
      title: 'ラリー練習とゲーム形式',
      content: 'ラリー練習では正確性と継続性を重視して取り組みました。ゲーム形式の練習では実戦的な戦術を意識しました。相手の動きを読んでコートの空いているところを狙う技術も少しずつ身についてきていると感じます。',
      images: ['https://images.pexels.com/photos/1405354/pexels-photo-1405354.jpeg'],
      teacherComment: '戦術的な思考が向上しています。',
      publishedAt: new Date('2024-01-13T16:45:00'),
      isRead: true
    },
    {
      id: '5',
      studentName: '田中太郎',
      title: 'テニス専用体力トレーニング',
      content: '今日はテニスに必要な体力向上のためのメニューを中心に行いました。ラダートレーニング、サイドステップ、ダッシュなど、コート上での動きを意識したトレーニングを行いました。きつかったですが、テニスに必要な瞬発力がついてきているのを実感できます。',
      images: ['https://images.pexels.com/photos/1405361/pexels-photo-1405361.jpeg'],
      teacherComment: 'フットワークの向上が試合でも活かされています。',
      publishedAt: new Date('2024-01-12T17:00:00'),
      isRead: true
    },
    {
      id: '6',
      studentName: '田中太郎',
      title: 'スマッシュ練習',
      content: 'スマッシュ技術の向上を目指して集中的に練習しました。高いボールに対するポジショニングとタイミングを意識しました。まだまだ改善の余地がありますが、少しずつ力強いスマッシュが打てるようになってきたと思います。',
      images: ['https://images.pexels.com/photos/1405356/pexels-photo-1405356.jpeg', 'https://images.pexels.com/photos/1405357/pexels-photo-1405357.jpeg'],
      teacherComment: 'スマッシュのフォームが安定してきています。',
      publishedAt: new Date('2024-01-11T16:30:00'),
      isRead: true
    },
    {
      id: '7',
      studentName: '田中太郎',
      title: 'ダブルス戦術練習',
      content: '今日はダブルスでの戦術面での練習を行いました。パートナーとのポジショニングやコンビネーションプレーを学びました。頭で理解することと実際にコートで動くことの違いを感じましたが、とても勉強になりました。',
      images: ['https://images.pexels.com/photos/1405358/pexels-photo-1405358.jpeg'],
      teacherComment: 'ダブルスでの連携が良くなっています。実践でも活かしていきましょう。',
      publishedAt: new Date('2024-01-10T15:45:00'),
      isRead: true
    },
    {
      id: '8',
      studentName: '田中太郎',
      title: '他校との練習試合',
      content: '他校のテニス部との練習試合を行いました。普段とは違うプレースタイルの相手との試合で、新しい発見がたくさんありました。自分の技術的な課題も見えてきて、とても有意義な時間でした。',
      images: ['https://images.pexels.com/photos/1405359/pexels-photo-1405359.jpeg'],
      teacherComment: '他校との試合で多くのことを学べたようですね。',
      publishedAt: new Date('2024-01-09T16:15:00'),
      isRead: true
    }
  ]);

  const [selectedReport, setSelectedReport] = useState<ParentReport | null>(null);

  // 初期選択されたレポートがある場合、それを設定
  React.useEffect(() => {
    if (initialSelectedReportId) {
      const report = reports.find(r => r.id === initialSelectedReportId);
      if (report) {
        setSelectedReport(report);
        if (!report.isRead) {
          setReports(prev => prev.map(r => 
            r.id === report.id ? { ...r, isRead: true } : r
          ));
        }
      }
    }
  }, [initialSelectedReportId, reports]);

  const handleReportClick = (report: ParentReport) => {
    setSelectedReport(report);
    if (!report.isRead) {
      setReports(prev => prev.map(r => 
        r.id === report.id ? { ...r, isRead: true } : r
      ));
    }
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
                    {selectedReport.publishedAt.toLocaleDateString('ja-JP', {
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

            {/* Student Content */}
            <div className="mb-6">
              <div className="flex items-center text-sm font-medium text-gray-700 mb-3">
                <User className="h-4 w-4 mr-1 text-blue-500" />
                生徒より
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
                  <MessageSquare className="h-4 w-4 mr-1 text-orange-500" />
                  教員より
                </div>
                <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded">
                  <p className="text-gray-800 leading-relaxed">
                    {selectedReport.teacherComment}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">配信済みのチームノート一覧</h2>
        <p className="text-gray-600 mt-2">過去に部員から配信されたチームノートを閲覧できます。</p>
      </div>

      <div className="grid gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            onClick={() => handleReportClick(report)}
            className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer ${
              !report.isRead ? 'ring-2 ring-orange-200' : ''
            }`}
          >
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                    {!report.isRead && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        未読
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <User className="h-4 w-4 mr-1" />
                    <span className="mr-4">{report.studentName}</span>
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>
                      {report.publishedAt.toLocaleDateString('ja-JP', {
                        month: 'long',
                        day: 'numeric',
                        weekday: 'short'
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
                  <p className="text-gray-700 text-sm line-clamp-3 mb-3">
                    {report.content}
                  </p>
                  
                  {report.teacherComment && (
                    <div className="bg-orange-50 border-l-4 border-orange-400 p-2 rounded">
                      <p className="text-sm text-orange-800">
                        <span className="font-medium">教員コメント: </span>
                        {report.teacherComment.length > 50 
                          ? `${report.teacherComment.substring(0, 50)}...`
                          : report.teacherComment
                        }
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center text-sm text-orange-600">
                  <Eye className="h-4 w-4 mr-1" />
                  クリックして詳細を見る
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsList;