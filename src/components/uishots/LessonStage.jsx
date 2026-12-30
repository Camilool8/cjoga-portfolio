// A lesson page from Kubestronaut Learn: step 6 of lesson 4.4, with the
// step's own text and the picture the course's scene engine draws for it,
// recoloured to this site's palette (public/images/learn-lesson-4-4.webp,
// from the course's art/ch-04-dark.svg).
function LessonStage({ label }) {
  return (
    <figure className="uishot chapter-dark" role="img" aria-label={label}>
      <div className="uishot__frame" aria-hidden="true">
        <div className="uishot__bar">
          <i />
          <i />
          <i />
          <b>camilool8.github.io/kubestronaut-learn</b>
        </div>
        <div className="sim">
          <div className="sim__top">
            <span className="sim__brand">kubestronaut-learn</span>
            <span className="sim__crumb">4.4 · ReplicaSets and Deployments</span>
          </div>
          <div className="lesson__body">
            <div className="sim__task">
              <small>STEP 6</small>
              <strong>One extra Pod at a time</strong>
              <p>
                The Deployment may add <b>one extra Pod</b>, and must keep three <b>available</b>, which
                means ready for traffic.
              </p>
              <p>
                Two settings say so, <code>maxSurge</code> and <code>maxUnavailable</code>.
              </p>
              <span className="lesson__next">Next: A new one is ready, an old one stops</span>
            </div>
            <div className="lesson__stage">
              <img
                src="/images/learn-lesson-4-4.webp"
                alt=""
                width="1280"
                height="764"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export default LessonStage;
