import React, { useState } from 'react';
import { Upload, X, Image, MessageSquare, ArrowLeft } from 'lucide-react';

interface CreateReportProps {
  onReportSubmitted?: () => void;
  onNavigate?: (tab: string) => void;
}

const CreateReport: React.FC<CreateReportProps> = ({ onReportSubmitted, onNavigate }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [isDraft, setIsDraft] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleImageUpload = (files: FileList | null) => {
    if (!files) return;
    
    const newImages = Array.from(files).slice(0, 2 - images.length);
    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleImageUpload(e.dataTransfer.files);
  };

  const handleSubmit = async (asDraft = false) => {
    if (!asDraft && (!title.trim() || !content.trim() || images.length === 0)) {
      alert('タイトル、内容、写真は必須項目です。');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsDraft(asDraft);
    
    if (asDraft) {
      alert('下書きを保存しました');
    } else {
      alert('チームノートを提出しました！教員の承認をお待ちください');
      // Reset form
      setTitle('');
      setContent('');
      setImages([]);
      
      // Notify parent component that a report was submitted
      if (onReportSubmitted) {
        onReportSubmitted();
      }
    }
  };

  const characterCount = content.length;
  const isOverLimit = characterCount > 500;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">新しいチームノートを作成</h2>
            {onNavigate && (
              <button
                onClick={() => onNavigate('dashboard')}
                className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors duration-200"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                ホームに戻る
              </button>
            )}
          </div>
          
          {/* Title Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              タイトル <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="練習内容のタイトルを入力してください"
            />
          </div>

          {/* Image Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              写真 (最大2枚) <span className="text-red-500">*</span>
            </label>
            
            {images.length < 2 && (
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
                  dragActive ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 mb-2">写真をドラッグ&ドロップ、またはクリックしてアップロード</p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageUpload(e.target.files)}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 cursor-pointer"
                >
                  <Image className="h-4 w-4 mr-2" />
                  写真を選択
                </label>
              </div>
            )}

            {/* Image Preview */}
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg border"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                      {index + 1}枚目
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Content Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              練習内容・感想 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                isOverLimit ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="今日の練習メニューや振り返りを記入しましょう（保護者の方が読むことを意識して書きましょう）"
            />
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center text-sm text-gray-500">
                <MessageSquare className="h-4 w-4 mr-1" />
                ヒント：今日の練習で一番大変だったことは？ 今日新たにできるようになったことは？
              </div>
              <div className={`text-sm ${isOverLimit ? 'text-red-500' : 'text-gray-500'}`}>
                {characterCount}/500文字
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              onClick={() => handleSubmit(true)}
              disabled={isSubmitting}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50"
            >
              {isSubmitting && isDraft ? '保存中...' : '下書き保存'}
            </button>
            <button
              onClick={() => handleSubmit(false)}
              disabled={isSubmitting || isOverLimit}
              className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors duration-200 disabled:opacity-50"
            >
              {isSubmitting && !isDraft ? '提出中...' : '提出する'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateReport;