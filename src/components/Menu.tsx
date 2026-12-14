import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { links } from "../utils/constants";

function Menu({ url }: { url?: URL }) {
	const [isOpen, setIsOpen] = useState(false);
	const currentUrl = url ?? new URL(window.location.href);

	return (
		<>
			<button
				type="button"
				className="inline-flex h-10 w-10 items-center justify-center border border-line/20 bg-transparent text-ink transition hover:border-accent-label hover:text-accent-label md:hidden"
				aria-label="Open navigation menu"
				onClick={() => setIsOpen(true)}
			>
				<svg
					width="20"
					height="20"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					aria-hidden="true"
				>
					<path d="M2 5.5h16M2 10h16M2 14.5h16" />
				</svg>
			</button>

			<Transition appear show={isOpen} as={Fragment}>
				<Dialog
					as="div"
					className="relative z-50 md:hidden"
					aria-label="Site navigation"
					onClose={() => setIsOpen(false)}
				>
					<Transition.Child
						as={Fragment}
						enter="ease-out duration-200"
						enterFrom="opacity-0"
						enterTo="opacity-100"
						leave="ease-in duration-150"
						leaveFrom="opacity-100"
						leaveTo="opacity-0"
					>
						<div className="fixed inset-0 bg-overlay/65" />
					</Transition.Child>

					<div className="fixed inset-0 overflow-hidden">
						<div className="flex min-h-full justify-end">
							<Transition.Child
								as={Fragment}
								enter="ease-out duration-300"
								enterFrom="translate-x-full"
								enterTo="translate-x-0"
								leave="ease-in duration-200"
								leaveFrom="translate-x-0"
								leaveTo="translate-x-full"
							>
								<Dialog.Panel className="flex min-h-screen w-full max-w-sm flex-col border-l border-line/20 bg-canvas px-5 py-5 shadow-[-12px_0_36px_rgb(var(--color-overlay)/0.24)]">
									<div className="flex items-center justify-between border-b border-line/20 pb-5">
										<Dialog.Title className="font-display text-sm font-semibold text-ink">
											Manan Joshi
										</Dialog.Title>
										<button
											type="button"
											className="grid h-10 w-10 place-items-center border border-line/20 text-ink transition hover:border-accent-label hover:text-accent-label"
											aria-label="Close navigation menu"
											onClick={() => setIsOpen(false)}
										>
											<svg
												width="18"
												height="18"
												viewBox="0 0 18 18"
												fill="none"
												stroke="currentColor"
												strokeWidth="1.5"
												aria-hidden="true"
											>
												<path d="m3 3 12 12M15 3 3 15" />
											</svg>
										</button>
									</div>

									<nav className="mt-7" aria-label="Mobile navigation">
										{links(currentUrl).map((link) => (
											<a
												key={link.text}
												className={`flex items-center border-b border-line/20 py-4 font-display text-xl font-medium transition ${
													link.highlighted
														? "text-ink"
														: "text-body hover:text-accent-link"
												}`}
												aria-current={link.highlighted ? "page" : undefined}
												href={link.href}
											>
												{link.text}
												<span
													className="ml-auto text-sm text-accent-link"
													aria-hidden="true"
												>
													→
												</span>
											</a>
										))}
									</nav>

									<div className="mt-auto border-t border-line/20 pt-5">
										<a
											className="text-sm font-semibold text-accent-link hover:text-accent-link-hover"
											href="mailto:mananjoshi1995@gmail.com"
										>
											Say hello
										</a>
									</div>
								</Dialog.Panel>
							</Transition.Child>
						</div>
					</div>
				</Dialog>
			</Transition>
		</>
	);
}

export default Menu;
