import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, Bell, User, MessageCircle, Search, Home, Building, Users, Shield, Settings, LogOut, Bot, List, ChevronDown } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import LanguageToggle from './LanguageToggle';

function Layout({ children }) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [userMenuOpen, setUserMenuOpen] = useState(false);
	const location = useLocation();
	const { user } = useUser();
	const userMenuRef = useRef(null);

	// Close user menu when clicking outside
	useEffect(() => {
		function handleClickOutside(event) {
			if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
				setUserMenuOpen(false);
			}
		}

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	// Close mobile menu when route changes
	useEffect(() => {
		setMobileMenuOpen(false);
	}, [location]);

	// Close mobile menu when clicking outside
	useEffect(() => {
		function handleClickOutside(event) {
			const mobileMenu = document.getElementById('mobile-menu');
			const mobileMenuButton = document.getElementById('mobile-menu-button');
			
			if (mobileMenu && mobileMenuButton && 
				!mobileMenu.contains(event.target) && 
				!mobileMenuButton.contains(event.target)) {
				setMobileMenuOpen(false);
			}
		}

		if (mobileMenuOpen) {
			document.addEventListener('mousedown', handleClickOutside);
		}
		
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [mobileMenuOpen]);

	// Main navigation items for all users - reduced to essential items
	const mainNavigation = [
		{ name: 'Hostels', href: '/search', icon: Search },
		{ name: 'Roommates', href: '/roommate-matcher', icon: Users },
	
		{ name: 'Account', href: '/account', icon: User },
	];

	// Additional navigation items moved to dropdown for cleaner navbar
	const dropdownNavigation = [
		// Roommates and AI Chat moved back to main nav
	];

	// Owner-specific quick links (also visible in demo for all users)
	const ownerNavigation = [
		{ name: 'Owner Dashboard', href: '/owner/dashboard', icon: Building },
		{ name: 'List Hostel', href: '/owner/new', icon: Building },
	];

	// Admin-specific quick links (also visible in demo for all users)
	const adminNavigation = [
		{ name: 'Admin Console', href: '/admin', icon: Shield },
		{ name: 'Verification Queue', href: '/admin/queue', icon: List },
	];

	// Keep top-level nav comprehensive for demo
	const navigation = [...mainNavigation];

	const isActive = (href) => location.pathname === href;

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40 transition-all duration-200">
				<div className="container">
					<div className="flex justify-between items-center h-16">
						{/* Logo */}
						<Link to="/" className="flex items-center hover:opacity-80 transition-opacity duration-200">
							<Home className="w-7 h-7 text-primary-500" />
							<span className="ml-2 text-lg font-bold text-gray-900">HostelHub</span>
						</Link>

						{/* Desktop Navigation */}
						<nav className="hidden lg:flex items-center space-x-1">
							{navigation.map((item) => (
								<Link
									key={item.name}
									to={item.href}
									className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
										isActive(item.href)
											? 'text-primary-600 bg-primary-50 border border-primary-100'
											: 'text-gray-600 hover:text-primary-600 hover:bg-primary-50/50'
									}`}
								>
									<item.icon className="w-4 h-4 mr-2" />
									{item.name}
								</Link>
							))}
						</nav>

						{/* Right side - Cleaner design */}
						<div className="flex items-center space-x-3">
							{/* Language Toggle */}
							<LanguageToggle />

							{/* Combined Notifications & Messages */}
							<div className="flex items-center space-x-1">
								<button 
									className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 relative group"
									aria-label="Notifications"
								>
									<Bell className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
									<span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center text-[10px] font-bold animate-pulse">
										3
									</span>
								</button>
								
								<button 
									className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 relative group"
									aria-label="Messages"
								>
									<MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
									<span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 rounded-full text-xs text-white flex items-center justify-center text-[10px] font-bold animate-pulse">
										2
									</span>
								</button>
							</div>

							{/* User Menu - Cleaner design */}
							<div className="relative" ref={userMenuRef}>
								<button 
									className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 group"
									onClick={() => setUserMenuOpen(!userMenuOpen)}
									aria-label="User menu"
								>
									<div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
										<User className="w-3.5 h-3.5 text-primary-600" />
									</div>
									<span className="hidden sm:block text-sm font-medium">
										{user?.name || 'Guest'}
									</span>
									<ChevronDown className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
								</button>

								{/* User Dropdown */}
								{userMenuOpen && (
									<div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
										<Link
											to="/account"
											className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
											onClick={() => setUserMenuOpen(false)}
										>
											<User className="w-4 h-4 mr-3" />
											Account
										</Link>
										<Link
											to="/owner/dashboard"
											className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
											onClick={() => setUserMenuOpen(false)}
										>
											<Building className="w-4 h-4 mr-3" />
											Owner Dashboard
										</Link>
										<Link
											to="/owner/new"
											className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
											onClick={() => setUserMenuOpen(false)}
										>
											<Building className="w-4 h-4 mr-3" />
											List Hostel
										</Link>
										<Link
											to="/admin"
											className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
											onClick={() => setUserMenuOpen(false)}
										>
											<Shield className="w-4 h-4 mr-3" />
											Admin Console
										</Link>
										<Link
											to="/admin/queue"
											className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
											onClick={() => setUserMenuOpen(false)}
										>
											<List className="w-4 h-4 mr-3" />
											Verification Queue
										</Link>
										<div className="border-t border-gray-100 my-1"></div>
										<button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
											<LogOut className="w-4 h-4 mr-3" />
											Sign Out
										</button>
									</div>
								)}
							</div>

							{/* Mobile menu button */}
							<button
								id="mobile-menu-button"
								className="lg:hidden p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
								onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							>
								{mobileMenuOpen ? (
									<X className="w-5 h-5" />
								) : (
									<Menu className="w-5 h-5" />
								)}
							</button>
						</div>
					</div>

					{/* Mobile Navigation - Cleaner design */}
					{mobileMenuOpen && (
						<>
							{/* Backdrop */}
							<div 
								className="lg:hidden fixed inset-0 bg-black bg-opacity-25 z-30"
								onClick={() => setMobileMenuOpen(false)}
							/>
							
							{/* Mobile Menu */}
							<div 
								id="mobile-menu" 
								className="lg:hidden py-4 border-t border-gray-100 bg-white relative z-40 animate-in slide-in-from-top-2 duration-200"
							>
								<nav className="space-y-2">
									{navigation.map((item) => (
										<Link
											key={item.name}
											to={item.href}
											className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
												isActive(item.href)
													? 'text-primary-600 bg-primary-50 border border-primary-100'
													: 'text-gray-600 hover:text-primary-600 hover:bg-primary-50/50'
											}`}
											onClick={() => setMobileMenuOpen(false)}
										>
											<item.icon className="w-5 h-5 mr-3" />
											{item.name}
										</Link>
									))}
									
									{/* Account link in mobile menu */}
									<Link
										to="/account"
										className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50/50 transition-colors"
										onClick={() => setMobileMenuOpen(false)}
									>
										<User className="w-5 h-5 mr-3" />
										Account
									</Link>

									{/* Owner quick links */}
									<Link
										to="/owner/dashboard"
										className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50/50 transition-colors"
										onClick={() => setMobileMenuOpen(false)}
									>
										<Building className="w-5 h-5 mr-3" />
										Owner Dashboard
									</Link>
									<Link
										to="/owner/new"
										className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50/50 transition-colors"
										onClick={() => setMobileMenuOpen(false)}
									>
										<Building className="w-5 h-5 mr-3" />
										List Hostel
									</Link>

									{/* Admin quick links */}
									<Link
										to="/admin"
										className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50/50 transition-colors"
										onClick={() => setMobileMenuOpen(false)}
									>
										<Shield className="w-5 h-5 mr-3" />
										Admin Console
									</Link>
									<Link
										to="/admin/queue"
										className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50/50 transition-colors"
										onClick={() => setMobileMenuOpen(false)}
									>
										<List className="w-5 h-5 mr-3" />
										Verification Queue
									</Link>
								</nav>
							</div>
						</>
					)}
				</div>
			</header>

			{/* Main Content */}
			<main className="flex-1">
				{children}
			</main>

			{/* Footer */}
			<footer className="bg-white border-t border-gray-200 mt-auto">
				<div className="container py-12">
					<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
						<div>
							<div className="flex items-center mb-4">
								<Home className="w-6 h-6 text-primary-500" />
								<span className="ml-2 text-lg font-bold">HostelHub</span>
							</div>
							<p className="text-gray-600 text-sm">
								Safe, verified hostel listings for students in Lahore.
							</p>
						</div>
						
						<div>
							<h3 className="font-semibold mb-4">For Students</h3>
							<ul className="space-y-2 text-sm text-gray-600">
								<li><Link to="/search" className="hover:text-primary-500">Find Hostels</Link></li>
								<li><Link to="/roommate-matcher" className="hover:text-primary-500">Roommate Matcher</Link></li>
								<li><Link to="/ai-chat" className="hover:text-primary-500">AI Chat Assistant</Link></li>
								<li><Link to="/account" className="hover:text-primary-500">My Account</Link></li>
								<li><Link to="#" className="hover:text-primary-500">Safety Guide</Link></li>
							</ul>
						</div>
						
						<div>
							<h3 className="font-semibold mb-4">For Owners</h3>
							<ul className="space-y-2 text-sm text-gray-600">
								<li><Link to="/owner/new" className="hover:text-primary-500">List Your Hostel</Link></li>
								<li><Link to="/owner/dashboard" className="hover:text-primary-500">Owner Dashboard</Link></li>
								<li><Link to="#" className="hover:text-primary-500">Verification Process</Link></li>
								<li><Link to="#" className="hover:text-primary-500">Pricing Plans</Link></li>
							</ul>
						</div>
						
						<div>
							<h3 className="font-semibold mb-4">Support & Resources</h3>
							<ul className="space-y-2 text-sm text-gray-600">
								<li><Link to="#" className="hover:text-primary-500">Help Center</Link></li>
								<li><Link to="#" className="hover:text-primary-500">Contact Us</Link></li>
								<li><Link to="#" className="hover:text-primary-500">Report Issue</Link></li>
								<li><Link to="#" className="hover:text-primary-500">Community Forum</Link></li>
							</ul>
						</div>
					</div>
					
					<div className="border-t border-gray-200 pt-8 mt-8">
						<p className="text-center text-sm text-gray-600">
							© 2025 HostelHub. All rights reserved.
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default Layout;