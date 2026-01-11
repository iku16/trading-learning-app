export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 leading-relaxed">
          トレードで稼ぎたい。<br />
          でも、なぜ負けているのか分からない。
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          本を読み、noteを買い、手法を探してきた。<br />
          それでも実際のトレードでは、
          <br />
          「なぜ入ったのか説明できない」
          「気づいたら損切りしている」
          <br />
          そんな取引を繰り返していませんか。
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          問題は、才能でも根性でもありません。<br />
          <span className="font-semibold text-white">
            トレードの判断基準を、実戦で使える形で持っていないだけです。
          </span>
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          このサイトでは、実際にトレードをしながら<br />
          「やるべき取引」と「やってはいけない取引」を切り分け、<br />
          お金が増える取引の感覚を、少しずつ体に覚えさせていきます。
        </p>

        <div className="border border-gray-700 rounded-lg p-6 mb-10">
          <p className="text-gray-200 text-base leading-relaxed">
            このサイトは、<br />
            <span className="font-semibold text-white">
              「トレードが上手くなるまで、できるだけトレードさせない」
            </span>
            <br />
            少し変わった学習サイトです。
          </p>
        </div>

        <button className="w-full md:w-auto bg-white text-gray-900 font-semibold px-8 py-4 rounded-md hover:bg-gray-200 transition">
          トレード判断を始める（準備中）
        </button>
      </div>
    </main>
  );
}
