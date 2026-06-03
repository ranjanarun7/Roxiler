import { Box, CircularProgress } from "@mui/material";

const Loader = () => (
	<Box
		sx={{
			minHeight: 160,
			display: "flex",
			alignItems: "center",
			justifyContent: "center"
		}}
	>
		<CircularProgress />
	</Box>
);

export default Loader;
