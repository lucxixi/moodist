import type { SceneLayer } from '@/data/scene-layers';

import styles from './scenes.module.css';

interface SceneLayersProps {
  layers: Array<SceneLayer>;
  title: string;
  variant?: 'hero' | 'compact';
}

export function SceneLayers({
  layers,
  title,
  variant = 'hero',
}: SceneLayersProps) {
  return (
    <div className={styles.layers} data-variant={variant}>
      <div className={styles.layersHeader}>
        <span>{title}</span>
      </div>
      <div className={styles.layerList}>
        {layers.map(layer => (
          <div className={styles.layer} key={layer.id}>
            <span className={styles.layerName}>{layer.label}</span>
            <span className={styles.layerLine}>
              <span style={{ width: `${layer.value}%` }} />
            </span>
            <span className={styles.layerValue}>{layer.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
