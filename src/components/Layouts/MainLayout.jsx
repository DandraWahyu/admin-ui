import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";

function MainLayout(props) {
	const { children } = props;

	return (
		<>
			<div className="flex min-h-screen">
				{/* aside / sidebar start */}
				<aside className="bg-black text-white w-28 sm:w-64 flex flex-col justify-between px-4 py-6">
					{/* bagian atas: logo + navigasi menu */}
					<div>
						<div className="mb-10 px-2">
							<Logo variant="secondary" />
						</div>
						<nav>
							<div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
								<div className="mx-auto sm:mx-0">O</div>
								<div className="ms-3 hidden sm:block">Overview</div>
							</div>
							<div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
								<div className="mx-auto sm:mx-0">B</div>
								<div className="ms-3 hidden sm:block">Balances</div>
							</div>
							<div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
								<div className="mx-auto sm:mx-0">T</div>
								<div className="ms-3 hidden sm:block">Transactions</div>
							</div>
						</nav>
					</div>
					{/* bagian bawah: logout + info user */}
					<div>
						<div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
							<div className="mx-auto sm:mx-0">L</div>
							<div className="ms-3 hidden sm:block">Logout</div>
						</div>
						<div className="border my-10 border-b-special-bg"></div>
						<div className="flex justify-between items-center">
							<div>Avatar</div>
							<div className="hidden sm:block">
								Username
								<br />
								View Profile
							</div>
							<div className="hidden sm:block">icon</div>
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
								<div className="text-gray-02 font-bold mr-4">Username</div>
								<div className="text-gray-02">May 19, 2023</div>
							</div>
							<div className="flex items-center">
								<div className="mr-4">Icon</div>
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
