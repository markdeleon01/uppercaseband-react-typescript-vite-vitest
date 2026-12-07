const getMembers = async function () {
	/* c8 ignore start */
	const response = await fetch(
		'/api/members'
	)
	if (response.status === 200) {
		return await response.json()
	} else {
		return null
	}
	/* c8 ignore stop */
}

export const fetchMembers = getMembers
