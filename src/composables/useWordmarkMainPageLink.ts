import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { preservedQueryFromLocationQuery } from '@/appearance/url-query'

/** English Wikipedia main page title (`ArticleWrapper` applies Main Page header chrome). */
export const WIKIPEDIA_MAIN_PAGE_TITLE = 'Main Page'

/** Gallery route for the Main Page template — canonical URL has no **`?title=`**. */
export const MAIN_PAGE_TEMPLATE_PATH = '/template-main-page'

/** Prototype index (home gallery). */
export const PROTOTYPE_GALLERY_PATH = '/'

/** Router **`to`** for the Wikipedia wordmark — prototype gallery; skin/theme query preserved. */
export function useWordmarkMainPageLink() {
  const route = useRoute()

  return computed(() => ({
    path: PROTOTYPE_GALLERY_PATH,
    query: preservedQueryFromLocationQuery(route.query),
  }))
}
