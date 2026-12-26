import { Navigate, useParams } from "react-router-dom"
import { BRAND_SLUGS } from "@/lib/brands"

/** Old /brand/<id>/products URLs, and brands without a product page of their own: send them to the brand page. */
const LegacyBrandRedirect = () => {
  const { brandId = "" } = useParams<{ brandId: string }>()
  return <Navigate to={`/brand/${BRAND_SLUGS[brandId] ?? brandId}`} replace />
}

export default LegacyBrandRedirect
