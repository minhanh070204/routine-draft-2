'use client';

export default function PlaceholderPage({ title, description }: { title: string; description: string }) {
    return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-xl font-bold text-gray-700 mb-2">{title}</h2>
                <p className="text-gray-500 text-sm">{description}</p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    Sắp ra mắt
                </button>
            </div>
        </div>
    );
}
