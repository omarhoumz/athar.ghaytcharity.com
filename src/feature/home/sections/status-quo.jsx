export function StatusQuo() {
  return (
    <section
      id='status-quo'
      className='bg-gradient-to-b from-[#EFF6FF] px-6 py-20 md:px-10 md:py-28'
    >
      <div className='mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-8'>
        <div>
          <h2 className='text-3xl font-bold'>ما الذي يحدث اليوم؟</h2>
          <p className='mt-4 max-w-prose text-lg text-pretty text-gray-700'>
            في دوار توغزة بإقليم زاكورة، الذي زاره متطوعو مبادرة أثر، يعتمد
            السكان على بئر واحد صبيبه ضعيف، لا تشتغل مضخته إلا مرة واحدة في
            اليوم لمدة أربعين دقيقة. عشرات القوارير تصطف عند السقاية لكل عائلة،
            وقد تنتظر يوماً أو يومين قبل أن يأتي دورها.
          </p>
          <div className='mt-4 border-s-4 border-blue-600 bg-blue-50 px-5 py-6'>
            <blockquote className='max-w-prose text-lg font-medium text-pretty text-gray-700'>
              ”كاينين عشرات البيدوزات لكل عائلة ولكل دار... كيبقاو كيتسناو من
              يوم حتى ليومين.“
            </blockquote>
            <p className='mt-2 text-sm text-gray-600'>
              <cite>- متطوع من مبادرة أثر، خلال زيارة الدوار</cite>
            </p>
          </div>
          <p className='mt-4 text-xl font-bold text-pretty text-blue-500'>
            الحل واضح: بئر جديد… والفرصة اليوم بين أيدينا.
          </p>
        </div>
        <div className='aspect-square'>
          <img
            src='/water-point.webp'
            srcSet='/water-point-528.webp 528w, /water-point-720.webp 720w, /water-point.webp 1056w'
            sizes='(min-width: 1152px) 528px, (min-width: 768px) 45vw, calc(100vw - 48px)'
            alt='سكان القرية يملؤون قوارير الماء من السقاية'
            width={1056}
            height={1056}
            loading='lazy'
            decoding='async'
            className='size-full rounded-2xl object-cover shadow-xl'
          />
        </div>
      </div>
    </section>
  )
}
