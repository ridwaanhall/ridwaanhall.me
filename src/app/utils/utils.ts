import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

type Team = {
    name: string;
    role: string;
    avatar: string;
    linkedIn: string;
};

type Metadata = {
    title: string;
    publishedAt: string;
    summary: string;
    image?: string;
    images: string[];
    tag?: string;
    team: Team[];
};

function getMDXFiles(dir: string) {
    if (!fs.existsSync(dir)) {
        console.warn(`Directory not found: ${dir}`);
        return [];
    }

    return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

function readMDXFile(filePath: string) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
    }

    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(rawContent);

    const metadata: Metadata = {
        title: data.title || '',
        publishedAt: data.publishedAt,
        summary: data.summary || '',
        image: data.image || '',
        images: data.images || [],
        tag: data.tag || [],
        team: data.team || [],
    };

    return { metadata, content };
}

function getMDXData(dir: string) {
    const mdxFiles = getMDXFiles(dir);
    return mdxFiles.map((file) => {
        const { metadata, content } = readMDXFile(path.join(dir, file));
        const slug = path.basename(file, path.extname(file));

        return {
            metadata,
            slug,
            content,
        };
    });
}

export function getPosts(customPath = ['', '', '', '']) {
    let postsDir = path.join(process.cwd(), ...customPath);
    
    // If the directory doesn't exist with process.cwd(), try alternative resolutions
    if (!fs.existsSync(postsDir)) {
        // Try resolving from __dirname (this file's location: src/app/utils/)
        // Go up to project root: ../../../ then apply customPath
        const projectRoot = path.resolve(__dirname, '../../..');
        postsDir = path.join(projectRoot, ...customPath);
        
        console.warn(`Original path not found: ${path.join(process.cwd(), ...customPath)}`);
        console.warn(`Trying alternative: ${postsDir}`);
    }
    
    return getMDXData(postsDir);
}