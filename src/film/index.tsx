import { FILMS, getFilmPoster } from "./films";
import styles from "./style.module.css";

// Mobile cards are full-width 16:9. Desktop cards are 70vw wide and full height
// with a cover fit, so on most screens the height decides the image width.
const POSTER_SIZES = "(max-width: 52.99em) 100vw, max(70vw, 178vh)";

export function FilmPage() {
  return (
    <div className={styles.filmGallery}>
      <div className={styles.filmGalleryTrack}>
        {FILMS.map((film, i) => (
          <a key={film.slug} className={styles.filmCard} href={`#film/${film.slug}`}>
            <img
              className={styles.filmCardImage}
              sizes={POSTER_SIZES}
              {...getFilmPoster(film)}
              alt=""
              decoding="async"
              fetchPriority={i < 2 ? "high" : "auto"}
            />
            <span className={styles.filmCardTitle}>{film.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
