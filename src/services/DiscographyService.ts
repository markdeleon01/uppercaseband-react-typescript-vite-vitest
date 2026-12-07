const getDiscography = async function () {
	/* c8 ignore start */
	const response = await fetch(
		'/api/discography'
	)
    if (response.status === 200) {
        return await response.json()
	} else {
		return null
	}
	/* c8 ignore stop */
}

export const fetchDiscography = getDiscography
