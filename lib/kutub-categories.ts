import type { NavItem } from "@/lib/constants"

type CategoryRecord = {
  _id?: string
  id?: string
  name?: string
  title?: string
  slug?: string
  type?: string
  Type?: string
  categoryType?: string
  category_type?: string
}

type CategoryResponse = {
  status?: boolean
  data?: unknown
  categories?: unknown
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

function asArray(value: unknown): CategoryRecord[] {
  if (!Array.isArray(value)) return []
  return value as CategoryRecord[]
}

function getCategoryList(payload: CategoryResponse): CategoryRecord[] {
  const data = payload.data

  if (Array.isArray(data)) return asArray(data)
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>
    return asArray(obj.categories ?? obj.items ?? obj.results)
  }

  return asArray(payload.categories)
}

export function buildKutubChildrenFromPayload(payload: unknown): NavItem[] {
  const parsed = payload as CategoryResponse
  const categories = getCategoryList(parsed)

  return categories
    .filter((item) => {
      const typeValue = (
        item.type ||
        item.Type ||
        item.categoryType ||
        item.category_type ||
        ""
      )
        .toString()
        .toLowerCase()
        .trim()
      return typeValue === "kutub"
    })
    .map((item) => {
      const label = (item.name || item.title || "").trim()
      const slugSource = (item.slug || item.name || item.title || "").trim()
      const slug = slugify(slugSource)

      return {
        label: label || "Kutub Category",
        href: slug ? `/kutub/${slug}` : "/kutub",
      }
    })
    .filter((item) => item.href !== "/kutub" || item.label !== "Kutub Category")
}

export function withKutubChildren(navItems: NavItem[], kutubChildren: NavItem[]): NavItem[] {
  return navItems.map((item) =>
    item.label === "Kutub" ? { ...item, children: kutubChildren } : item
  )
}
