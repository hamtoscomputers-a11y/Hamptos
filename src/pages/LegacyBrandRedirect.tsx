import { Navigate, useParams } from "react-router-dom"
import { brandPath } from "@/lib/brands"

/** Old /brand/<id>/products URLs: send them to the brand-name URL. */
const LegacyBrandRedirect = () => {
  const { brandId } = useParams<{ brandId: string }>()
  return <Navigate to={brandPath(brandId)} replace />
}

export default LegacyBrandRedirect
