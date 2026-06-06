import { auth } from "@wix/essentials";
import * as items from "@wix/wix-data-items-sdk";

export const PROJECTS_COLLECTION_ID = "pojects";

export type CmsProjectImage = {
	url: string;
	width?: number;
	height?: number;
	alt?: string;
};

export type CmsProject = {
	_id: string;
	name: string;
	description: string;
	image?: CmsProjectImage;
	githubLink: string;
	status: "live" | "archived" | "planned" | "wip";
};

function logPrefix(action: string): string {
	return `[cms:${PROJECTS_COLLECTION_ID}] ${action}`;
}

export async function getProjects(): Promise<CmsProject[]> {
	try {
		const elevatedQuery = auth.elevate(items.query);
		const { items: results } = await elevatedQuery(PROJECTS_COLLECTION_ID)
			.descending("_updatedDate")
			.find();

		return results as CmsProject[];
	} catch (error) {
		console.error(logPrefix("getProjects failed:"), error);
		return [];
	}
}

export async function getProjectById(id: string): Promise<CmsProject | null> {
	try {
		const elevatedQuery = auth.elevate(items.query);
		const { items: results } = await elevatedQuery(PROJECTS_COLLECTION_ID)
			.eq("_id", id)
			.limit(1)
			.find();

		return (results[0] as CmsProject | undefined) ?? null;
	} catch (error) {
		console.error(logPrefix("getProjectById failed:"), error);
		return null;
	}
}
