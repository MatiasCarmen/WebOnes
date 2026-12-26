import { Link } from 'react-router'
import { PageBanner } from '../components/PageBanner'
import { banner, posts } from '../data/blog'
import { useMasonry } from '../hooks/useMasonry'

export function Blog() {
  const gridRef = useMasonry<HTMLDivElement>()

  return (
    <>
      <PageBanner banner={banner} />
      <div className="section-full p-tb80 bg-white inner-page-padding">
        <div className="container">
          <div className="masonry-outer news-grid clearfix row" ref={gridRef}>
            {posts.map((post, i) => (
              <div className="masonry-item col-lg-4 col-md-6 col-sm-12" key={i}>
                <div className="blog-post blog-grid date-style-2">
                  <div className="sx-post-media sx-img-effect img-reflection">
                    <Link to="/blog" aria-label={post.title}>
                      <img src={post.image} alt="" />
                    </Link>
                  </div>
                  <div className="sx-post-info p-t30">
                    <div className="sx-post-meta">
                      <ul>
                        <li className="post-date">
                          <strong>{post.day}</strong> <span>{post.month}</span>{' '}
                        </li>
                        <li className="post-author">
                          <Link to="/about">
                            By <span>{post.author}</span>
                          </Link>{' '}
                        </li>
                        <li className="post-comment">
                          {' '}
                          <Link to="/blog">{post.comments} Comments</Link>{' '}
                        </li>
                      </ul>
                    </div>
                    <div className="sx-post-title">
                      <h4 className="post-title">
                        <Link to="/blog">{post.title}</Link>
                      </h4>
                    </div>
                    <div className="sx-post-readmore">
                      <Link to="/blog" className="site-button-link">
                        View More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Paginación de muestra: aún no hay más entradas. */}
          <ul className="pagination m-t30 m-b0">
            {['«', '1', '2', '3', '4', '5', '»'].map((label) => (
              <li key={label} className={label === '1' ? 'active' : ''}>
                <Link to="/blog">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
