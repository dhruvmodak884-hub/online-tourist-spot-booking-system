import { Icon } from './Icons';

export function Loader({ label = 'Loading Explore Kolkata...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <Icon name="spinner" size={44} />
      <span>{label}</span>
    </div>
  );
}
