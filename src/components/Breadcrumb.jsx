import Link from 'next/link';

export default function Breadcrumb({ title, currentLabel, bgImage = '/img/breadcrumb-bg.jpg' }) {
  return (
    <section
      className="breadcrumb-option spad set-bg"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="breadcrumb__text">
              <h1>{title}</h1>
              <div className="breadcrumb__links">
                <Link href="/">Home</Link>
                <span>{currentLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
