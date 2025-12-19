export interface Organization {
    id: number;
    organization_id: string;
    name: string;
    title: string;
    description?: string;
    image_url?: string;
    created_at?: string;
    updated_at?: string;
  }
  
  export interface Ressource {
    id: number;
    ressource_id: string;
    name: string;
    description?: string;
    format?: string;
    url?: string;
    url_type?: string;
    created_at?: string;
    updated_at?: string;
  }
  
  export interface Tag {
    id: number;
    tag_id: string;
    name: string;
  }
  
  export interface Dataset {
    id: number;
    source: string;
    source_id: string;
    title: string;
    description?: string;
    author_email?: string;
    created_at: string;
    updated_at: string;
    organization?: Organization;
    ressources: Ressource[];
    tags: Tag[];
  }
  