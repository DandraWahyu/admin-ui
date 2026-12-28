import React, { useContext } from "react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { NavLink } from "react-router-dom";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
import Icon from "../Elements/Icon";
import { ThemeContext } from "../../context/themeContext";
import { AuthContext } from "../../context/authContext";
import { logoutService } from "../../services/authService";

const menu = [
	{ id: 1, name: "Overview", icon: <Icon.Overview />, link: "/" },
	{ id: 2, name: "Balances", icon: <Icon.Balance />, link: "/balance" },
	{ id: 3, name: "Transaction", icon: <Icon.Transaction />, link: "/transaction" },
	{ id: 4, name: "Bills", icon: <Icon.Bill />, link: "/bill" },
	{ id: 5, name: "Expenses", icon: <Icon.Expense />, link: "/expense" },
	{ id: 6, name: "Goals", icon: <Icon.Goal />, link: "/goal" },
	{ id: 7, name: "Settings", icon: <Icon.Setting />, link: "/setting" },
];

const themes = [
	{ name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
	{ name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
	{ name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
	{ name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
	{ name: "theme-brown", bgcolor: "bg-[#8B4513]", color: "#8B4513" },
];

function MainLayout(props) {
	const { children } = props;
	const { theme, setTheme } = useContext(ThemeContext);
	const { user, logout } = useContext(AuthContext);
	console.log(user);

	const handleLogout = async () => {
		try {
			await logoutService();
			logout();
		} catch (err) {
			console.error(err);
			if (err.status === 401) {
				logout();
			}
		}
	};

	return (
		<>
			<div className={`flex min-h-screen ${theme.name}`}>
				{/* aside / sidebar start */}
				<aside className="bg-black text-white w-28 sm:w-64 flex flex-col justify-between px-4 py-6">
					{/* bagian atas: logo + navigasi menu */}
					<div>
						<div className="mb-10 px-2">
							<Logo variant="secondary" />
						</div>
						<nav>
							{menu.map((item) => (
								<NavLink
									key={item.id}
									to={item.link}
									end={item.link === "/"}
									className={({ isActive }) =>
										`flex px-4 py-3 rounded-md hover:text-white hover:font-bold hover:scale-105 ${
											isActive
												? "bg-primary text-white font-bold"
												: "hover:bg-special-bg3"
										}`
									}
								>
									<div className="mx-auto sm:mx-0">{item.icon}</div>
									<div className="ms-3 hidden sm:block">{item.name}</div>
								</NavLink>
							))}
						</nav>
						<div className="mt-6 px-2">
							Themes
							<div className="flex flex-col sm:flex-row gap-2 items-center">
								{themes.map((t) => (
									<div
										key={t.name}
										className={`${t.bgcolor} w-6 h-6 rounded-md cursor-pointer mb-2`}
										onClick={() => setTheme(t)}
									></div>
								))}
							</div>
						</div>
					</div>
					{/* bagian bawah: logout + info user */}
					<div>
						<div
							onClick={handleLogout}
							className="flex bg-special-bg3 text-white px-4 py-3 rounded-md cursor-pointer"
						>
							<div className="mx-auto sm:mx-0">
								<Icon.Logout className="text-primary" />
							</div>
							<div className="ms-3 hidden sm:block">Logout</div>
						</div>
						<div className="border my-10 border-b-special-bg"></div>
						<div className="flex justify-between items-center">
							<div>Avatar</div>
							<div className="hidden sm:block">
								{user?.name}
								<br />
								View Profile
							</div>
							<div className="hidden sm:block">
								<Icon.ChevronRight />
							</div>
						</div>
					</div>
				</aside>
				{/* aside / sidebar end */}

				{/* bagian kanan start */}
				<div className="flex-1 flex flex-col">
					{/* header start */}
					<header className="bg-special-mainBg border-b border-gray-05">
						<div className="flex justify-between items-center px-6 py-4">
							<div className="flex items-center">
								<div className="text-gray-02 font-bold mr-4">{user?.name}</div>
								<div className="text-gray-02">May 19, 2023</div>
							</div>
							<div className="flex items-center">
								<NotificationsIcon
									className="text-primary mr-4 animate-bounce"
									sx={{ fontSize: 28 }}
								/>
								<div className="w-48">
									<Input
										placeholder="Search"
										backgroundColor="bg-white"
										border="border-white"
									/>
								</div>
							</div>
						</div>
					</header>
					{/* header end */}

					{/* main content start */}
					<main className="flex-1 bg-special-mainBg p-6">{children}</main>
					{/* main content end */}
				</div>
				{/* bagian kanan end */}
			</div>
		</>
	);
}

export default MainLayout;
