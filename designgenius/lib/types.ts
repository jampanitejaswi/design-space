export type Occupancy = 'single' | 'couple' | 'family' | 'studio';

export interface UserProfile {
  userId: string;
  displayName: string;
  photoURL?: string;
  designDNAId?: string;
  createdAt: number;
}

export interface StylePreferences {
  selectedStyle: string; // e.g., "mid-century", "scandinavian"
  preferredColors: string[]; // hex or color names
  occupancy: Occupancy;
  sustainabilityPref: boolean;
}

export interface DesignDocument {
  id: string;
  ownerId: string;
  collaborators: string[];
  title: string;
  floorPlanUrl?: string;
  roomPhotos: string[];
  sketchJson?: any;
  stylePreferences: StylePreferences;
  generatedImages: string[]; // URLs from Stability
  arSceneConfig?: any;
  createdAt: number;
  updatedAt: number;
}

export interface DNAVectorPoint {
  colorHistogram: number[]; // length 12 bins
  furnitureEmbedding: number[]; // length 32
}

export interface DNAProfile {
  id: string;
  userId: string;
  centroidColorHistogram: number[];
  centroidFurnitureEmbedding: number[];
  clusterK: number;
  createdAt: number;
}

export interface Battle {
  id: string;
  title: string;
  variantImageUrls: string[]; // two or more variants
  votes: Record<string, number>; // variant index -> count
  createdBy: string;
  createdAt: number;
}