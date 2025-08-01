import React from 'react';
import { FileText, Eye, PlusCircle, Calendar, User, ArrowRight, CheckSquare } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface RecentReport {
  id: string;
  studentName: string;
  title: string;
  content: string;
  images: string[];
  publishedAt: Date;
}

export default function Home({ onNavigate }) {
  const { user } = useAuth();

  // 最近の配信済みチームノート（モックデータ）
  const recentReports: RecentReport[] = [
    {
      id: '1',
      studentName: '田中太郎',
      title: 'フォアハンドとバックハンドの基礎練習',
      content: '今日はフォアハンドとバックハンドの基礎練習からスタートしました。ラケットの握り方から始まり、正しいスイングフォームを意識して取り組みました。',
      images: ['https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg'],
      publishedAt: new Date('2024-01-15T16:00:00')
    },
    {
      id: '4',
      studentName: '佐藤花子',
      title: 'ラリー練習とゲーム形式',
      content: 'ラリー練習では正確性と継続性を重視して取り組みました。ゲーム形式の練習では実戦的な戦術を意識しました。',
      images: ['https://images.pexels.com/photos/1405354/pexels-photo-1405354.jpeg'],
      publishedAt: new Date('2024-01-14T16:45:00')
    },
    {
      id: '5',
      studentName: '山田健太',
      title: 'テニス専用体力トレーニング',
      content: '今日はテニスに必要な体力向上のためのメニューを中心に行いました。ラダートレーニング、サイドステップ、ダッシュなど、コート上での動きを意識したトレーニングを行いました。',
      images: ['https://images.pexels.com/photos/1405361/pexels-photo-1405361.jpeg'],
      publishedAt: new Date('2024-01-13T17:00:00')
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">ホーム</h1>
        <p className="text-gray-600 mt-2">毎日の部活風景を記録して、振り返りを実践していきましょう！</p>
      </div>

      {/* Welcome Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
        <h2 className="text-xl font-semibold text-blue-900 mb-2">
          {user?.userType === 'teacher' ? `${user?.name}先生　本日もお疲れ様です！` : `${user?.name}さん　今日も部活お疲れ様です！`}
        </h2>
        <p className="text-blue-700">
          {user?.userType === 'teacher' ? '生徒たちのチームノートを確認して、保護者へ配信しましょう！' : '今日はチームでどんな練習をしましたか？'}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mt-8">
        {user?.userType === 'student' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* 新しいチームノートを作成 */}
            <button
              onClick={() => onNavigate('create')}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 rounded-lg shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 text-left"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                  <PlusCircle className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">新しいチームノートを作成</h3>
                  <p className="text-orange-100">
                    今日の練習内容や感想を記録しましょう
                  </p>
                </div>
              </div>
            </button>

            {/* 過去のチームノートを確認 */}
            <button
              onClick={() => onNavigate('my-reports')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 rounded-lg shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 text-left"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                  <Eye className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">過去のチームノートを確認</h3>
                  <p className="text-blue-100">
                    これまでの練習記録を振り返りましょう
                  </p>
                </div>
              </div>
            </button>
          </div>
        )}

        {user?.userType === 'teacher' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* 承認待ちのチームノートを確認 */}
            <button
              onClick={() => onNavigate('pending')}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 rounded-lg shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 text-left"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                  <CheckSquare className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">承認待ちのチームノートを確認</h3>
                  <p className="text-orange-100">
                    生徒から提出されたチームノートを承認しましょう
                  </p>
                </div>
              </div>
            </button>

            {/* 配信済みのチームノートを確認 */}
            <button
              onClick={() => onNavigate('published')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 rounded-lg shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 text-left"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                  <Eye className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">配信済みのチームノートを確認</h3>
                  <p className="text-blue-100">
                    承認・配信済みの練習記録を確認しましょう
                  </p>
                </div>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* 最近のチームノート */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">部員の皆さんが作成した最近のチームノート</h2>
          <button
            onClick={() => onNavigate('my-reports')}
            className="flex items-center text-orange-600 hover:text-orange-700 font-medium transition-colors duration-200"
          >
            すべて見る
            <ArrowRight className="h-4 w-4 ml-1" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {recentReports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:scale-105"
              onClick={() => onNavigate('my-reports')}
            >
              <div className="p-6">
                {/* 画像 */}
                {report.images.length > 0 && (
                  <div className="mb-4">
                    <img
                      src={report.images[0]}
                      alt="Report image"
                      className="w-full h-32 object-cover rounded-md"
                    />
                  </div>
                )}

                {/* タイトル */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {report.title}
                </h3>

                {/* 作成者と日付 */}
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-3">{report.studentName}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>
                    {report.publishedAt.toLocaleDateString('ja-JP', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>

                {/* 内容プレビュー */}
                <p className="text-gray-700 text-sm line-clamp-3 mb-4">
                  {report.content}
                </p>

                {/* 詳細を見るボタン */}
                <div className="flex justify-end">
                  <div className="flex items-center text-sm text-orange-600 font-medium">
                    <Eye className="h-4 w-4 mr-1" />
                    詳細を見る
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-gray-600 mt-2">
        {user?.userType === 'teacher' 
          ? '生徒たちの毎日の記録を部のマネジメントに活かしましょう！'
          : '毎日の部活風景を記録して、振り返りを実践していきましょう！'
        }
      </p>
    </div>
  );
}