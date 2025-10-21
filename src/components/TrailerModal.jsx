import { useDispatch, useSelector } from 'react-redux';
import { setShowTrailer, clearTrailer } from '../store/slices/movieDetailSlice';
import './TrailerModal.css';

function TrailerModal() {
  const dispatch = useDispatch();
  const { trailer, showTrailer } = useSelector(state => state.movieDetail);

  const closeModal = () => {
    dispatch(setShowTrailer(false));
    setTimeout(() => {
      dispatch(clearTrailer());
    }, 300);
  };

  if (!showTrailer || !trailer) return null;

  return (
    <div className="trailer-modal" onClick={closeModal}>
      <div className="trailer-modal__content" onClick={(e) => e.stopPropagation()}>
        <button 
          className="trailer-modal__close btn btn-dark"
          onClick={closeModal}
        >
          <i className="bi bi-x-lg"></i>
        </button>
        
        <div className="trailer-modal__video-container">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
            title={trailer.name}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        <div className="trailer-modal__info p-3">
          <h4 className="text-white">{trailer.name}</h4>
          <p className="text-secondary">{trailer.type}</p>
        </div>
      </div>
    </div>
  );
}

export default TrailerModal;