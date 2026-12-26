import { PageBanner } from '../components/PageBanner'
import { banner, posts } from '../data/blog'
import { networks } from '../data/site'
import { useMasonry } from '../hooks/useMasonry'

const external = (href: string) => ({ href, target: '_blank', rel: 'noreferrer' })

export function Blog() {
  const gridRef = useMasonry<HTMLDivElement>()

  return (
    <>
      <PageBanner banner={banner} />
      <div className="section-full p-tb80 bg-white inner-page-padding">
        <div className="container">
          <div className="masonry-outer news-grid clearfix row" ref={gridRef}>
            {posts.map((post) => (
              <div className="masonry-item col-lg-4 col-md-6 col-sm-12" key={post.url}>
                <div className="blog-post blog-grid date-style-2">
                  <div className="sx-post-media sx-img-effect img-reflection">
                    <a {...external(post.url)} aria-label={post.title}>
                      <img src={post.image} alt="" />
                    </a>
                  </div>
                  <div className="sx-post-info p-t30">
                    <div className="sx-post-meta">
                      <ul>
                        <li className="post-date">
                          <strong>{post.day}</strong> <span>{post.month}</span>{' '}
                        </li>
                        <li className="post-author">
                          Por <span>{post.author}</span>
                        </li>
                      </ul>
                    </div>
                    <div className="sx-post-title">
                      <h4 className="post-title">
                        <a {...external(post.url)}>{post.title}</a>
                      </h4>
                    </div>
                    <div className="sx-post-readmore">
                      <a {...external(post.url)} className="site-button-link">
                        Leer en LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center m-t30">
            <a {...external(networks[0].url)} className="site-button btn-half">
              <span>Ver todo en LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
