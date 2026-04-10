import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BellOff,
  HeartOff,
  Settings2,
  Star,
  Ban,
  MessageSquare,
  UserX,
  Archive,
  Activity,
  History,
  Link,
  Heart, 
  MessageCircle, 
  Share2, 
  Music2, 
  Users, 
  Home, 
  Search, 
  PlusSquare, 
  User, 
  WifiOff, 
  Zap,
  ChevronDown,
  MoreVertical,
  ArrowLeft,
  Settings,
  Menu,
  LogOut,
  Shield,
  Bell,
  Lock,
  Bookmark,
  Key,
  Smartphone,
  MapPin,
  AtSign,
  Hash,
  Fingerprint,
  Cake,
  Mail,
  Info,
  CreditCard,
  UserCheck,
  ChevronRight,
  Clock,
  Sparkles,
  ShieldCheck,
  ShieldAlert,
  Play,
  HelpCircle,
  EyeOff,
  Type,
  Moon,
  FolderPlus,
  Grid,
  Download,
  Trash2,
  Folder,
  Camera,
  Scissors,
  Wand2,
  Plus,
  Ghost,
  Languages,
  Share,
  Video,
  Volume2,
  VolumeX,
  Image,
  Mic,
  Radio,
  Eye,
  X,
  Music,
  Smile,
  Filter,
  ArrowRight,
  ChevronLeft,
  RefreshCw,
  Timer,
  MoreHorizontal
} from 'lucide-react';
import { cn } from './lib/utils';
import { addToOfflineQueue, getOfflineQueue, clearOfflineQueue, cacheContent, getCachedContent } from './lib/db';
import { 
  auth, 
  db, 
  loginWithGoogle, 
  logout, 
  handleFirestoreError, 
  OperationType 
} from './firebase';
import { 
  onAuthStateChanged, 
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp, 
  increment,
  Timestamp
} from 'firebase/firestore';

// --- Types ---
interface Post {
  id: string;
  type: 'video' | 'image';
  url: string;
  author: string;
  authorUid?: string;
  authorAvatar?: string;
  caption: string;
  likes: number;
  comments: number;
  viewsCount?: number;
  repostOf?: string;
  collaborators?: string[];
  createdAt?: any;
}

interface Highlight {
  id: string;
  authorUid: string;
  title: string;
  coverUrl: string;
  storyIds: string[];
  createdAt: any;
}

// --- Components ---

// --- Components ---

const LoginView = () => {
  return (
    <div className="h-screen w-screen bg-white flex flex-col items-center justify-center p-8 text-center overflow-hidden">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-12"
      >
        <div className="w-24 h-24 bg-brand-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-brand-primary/40">
          <Zap className="w-12 h-12 text-white fill-current" />
        </div>
        <h1 className="font-display text-5xl font-bold tracking-tighter text-black mb-2">Vibeo</h1>
        <p className="text-black/40 font-medium">Catch the vibe, share the pulse.</p>
      </motion.div>

      <div className="w-full max-w-sm space-y-4">
        <button 
          onClick={() => loginWithGoogle()}
          className="w-full py-4 rounded-2xl bg-black text-white font-bold flex items-center justify-center gap-3 hover:bg-black/80 transition-all active:scale-95"
        >
          <img src="https://www.google.com/favicon.ico" className="w-5 h-5" referrerPolicy="no-referrer" />
          Continue with Google
        </button>
        <p className="text-[10px] text-black/20 px-8">
          By continuing, you agree to Vibeo's Terms of Service and Privacy Policy.
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl" />
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl" />
    </div>
  );
};

const LikesListView = ({ postId, onBack, onUserClick }: { postId: string; onBack: () => void; onUserClick: (u: string) => void; key?: string | number }) => {
  const [likers] = useState([
    { id: '1', username: 'neon_dancer', name: 'Alex Rivera', followers: '12.4k' },
    { id: '2', username: 'abstract_art', name: 'Elena Vance', followers: '8.2k' },
    { id: '3', username: 'sky_high', name: 'Marcus Chen', followers: '45.1k' },
    { id: '4', username: 'urban_explorer', name: 'Sarah Jenkins', followers: '2.3k' },
    { id: '5', username: 'pixel_perfect', name: 'David Kim', followers: '15.7k' },
  ]);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[110] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full bg-black/5 border border-black/10">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-xl font-bold">Likes</h2>
          <p className="text-xs text-black/40">Users who liked this</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {likers.map(user => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  onUserClick(user.username);
                  onBack();
                }}
                className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-brand-primary overflow-hidden"
              >
                <img 
                  src={`https://picsum.photos/seed/${user.username}/100/100`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
              <div>
                <button 
                  onClick={() => {
                    onUserClick(user.username);
                    onBack();
                  }}
                  className="font-bold hover:text-brand-primary transition-colors block text-left text-black"
                >
                  @{user.username}
                </button>
                <div className="text-xs text-black/40">{user.name} • {user.followers}</div>
              </div>
            </div>
            <button className="px-4 py-1.5 bg-brand-primary rounded-full text-xs font-bold text-white">Follow</button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const FollowersListView = ({ username, onBack, onUserClick }: { username: string; onBack: () => void; onUserClick: (u: string) => void; key?: string | number }) => {
  const [followers] = useState([
    { id: '1', username: 'neon_dancer', name: 'Alex Rivera', followers: '12.4k' },
    { id: '2', username: 'abstract_art', name: 'Elena Vance', followers: '8.2k' },
    { id: '3', username: 'sky_high', name: 'Marcus Chen', followers: '45.1k' },
    { id: '4', username: 'urban_explorer', name: 'Sarah Jenkins', followers: '2.3k' },
    { id: '5', username: 'pixel_perfect', name: 'David Kim', followers: '15.7k' },
    { id: '6', username: 'nature_lover', name: 'Emma Wilson', followers: '3.4k' },
    { id: '7', username: 'tech_guru', name: 'Ryan Smith', followers: '92.1k' },
    { id: '8', username: 'foodie_adventures', name: 'Lisa Wong', followers: '5.6k' },
  ]);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[110] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full bg-black/5 border border-black/10">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-xl font-bold">Followers</h2>
          <p className="text-xs text-black/40">@{username}'s community</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {followers.map(user => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  onUserClick(user.username);
                  onBack();
                }}
                className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-brand-primary overflow-hidden"
              >
                <img 
                  src={`https://picsum.photos/seed/${user.username}/100/100`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
              <div>
                <button 
                  onClick={() => {
                    onUserClick(user.username);
                    onBack();
                  }}
                  className="font-bold hover:text-brand-primary transition-colors block text-left text-black"
                >
                  @{user.username}
                </button>
                <div className="text-xs text-black/40">{user.name} • {user.followers}</div>
              </div>
            </div>
            <button className="px-4 py-1.5 bg-brand-primary rounded-full text-xs font-bold text-white">Follow</button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const UserProfileView = ({ 
  username, 
  onBack, 
  isOffline, 
  posts, 
  onShowFollowers, 
  onPostClick,
  isOwnProfile = false,
  onEditProfile,
  onOpenSettings,
  userProfile,
  onStartChat,
  showToast,
  onScroll
}: { 
  username: string, 
  onBack: () => void, 
  isOffline: boolean, 
  posts: Post[], 
  onShowFollowers: (u: string) => void,
  onPostClick: (post: Post) => void,
  isOwnProfile?: boolean,
  onEditProfile?: () => void,
  onOpenSettings?: () => void,
  userProfile?: any,
  onStartChat?: (targetUid: string) => void,
  showToast?: (msg: string) => void,
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void
}) => {
  const [targetUser, setTargetUser] = useState<any>(null);
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [isCreatingHighlight, setIsCreatingHighlight] = useState(false);
  const [editingHighlight, setEditingHighlight] = useState<Highlight | null>(null);
  const [selectedHighlight, setSelectedHighlight] = useState<Highlight | null>(null);
  const [activeProfileTab, setActiveProfileTab] = useState<'posts' | 'reels' | 'reposts' | 'collaborations'>('posts');
  const userPosts = posts.filter(p => p.author === username);
  const displayUser = targetUser || { username, name: username, bio: 'Loading...', avatar: '?' };

  const filteredPosts = userPosts.filter(post => {
    if (activeProfileTab === 'posts') return true;
    if (activeProfileTab === 'reels') return post.type === 'video';
    if (activeProfileTab === 'reposts') return post.repostOf;
    if (activeProfileTab === 'collaborations') return post.collaborators?.includes(displayUser.uid);
    return true;
  });

  useEffect(() => {
    if (!displayUser.uid) return;
    const q = query(
      collection(db, 'highlights'),
      where('authorUid', '==', displayUser.uid),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setHighlights(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Highlight)));
    });
    return () => unsubscribe();
  }, [displayUser.uid]);

  const handleShareProfile = async () => {
    const profileUrl = `${window.location.origin}/user/${username}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${username}'s Profile on Vibeo`,
          text: `Check out ${username}'s profile on Vibeo!`,
          url: profileUrl,
        });
      } catch (err) {
        console.error("Error sharing", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(profileUrl);
        if (showToast) showToast('Profile link copied to clipboard!');
      } catch (err) {
        console.error("Failed to copy", err);
      }
    }
  };

  useEffect(() => {
    if (isOwnProfile) {
      setTargetUser(userProfile);
    } else {
      const fetchUser = async () => {
        const q = query(collection(db, 'users'), where('username', '==', username), limit(1));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setTargetUser(snapshot.docs[0].data());
        }
      };
      fetchUser();
    }
  }, [username, isOwnProfile, userProfile]);
  
  return (
    <div onScroll={onScroll} className="h-full w-full p-6 pt-24 overflow-y-auto no-scrollbar pb-24 bg-white">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-full bg-black/5 border border-black/10">
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <h2 className="text-xl font-bold text-black">@{displayUser.username}</h2>
        </div>
        {isOwnProfile && onOpenSettings && (
          <button 
            onClick={onOpenSettings}
            className="p-2 rounded-full bg-black/5 border border-black/10 hover:bg-black/10 transition-colors"
          >
            <Menu className="w-6 h-6 text-black" />
          </button>
        )}
      </div>

      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent p-1 mb-4">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-3xl font-bold overflow-hidden text-black">
            {displayUser.avatarUrl ? (
              <img src={displayUser.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              displayUser.avatar
            )}
          </div>
        </div>
        <h2 className="text-xl font-bold text-black">@{displayUser.username}</h2>
        <p className="text-sm text-black/60 mb-4 text-center px-6">
          {displayUser.bio}
        </p>
        
        <div className="flex gap-12 mb-6">
          <div className="text-center">
            <div className="font-bold text-black">{displayUser.followingCount || 0}</div>
            <div className="text-[10px] uppercase tracking-widest text-black/40">Following</div>
          </div>
          <button 
            onClick={() => onShowFollowers(displayUser.username)}
            className="text-center hover:opacity-70 transition-opacity"
          >
            <div className="font-bold text-black">{displayUser.followersCount || 0}</div>
            <div className="text-[10px] uppercase tracking-widest text-black/40">Followers</div>
          </button>
        </div>

        {isOwnProfile ? (
          <div className="flex gap-3 w-full max-w-xs">
            <button 
              onClick={onEditProfile}
              className="flex-1 py-2 bg-black/5 border border-black/10 rounded-xl text-xs font-bold hover:bg-black/10 transition-colors text-black"
            >
              Edit Profile
            </button>
            <button 
              onClick={handleShareProfile}
              className="flex-1 py-2 bg-black/5 border border-black/10 rounded-xl text-xs font-bold hover:bg-black/10 transition-colors text-black flex items-center justify-center gap-2"
            >
              <Share className="w-3 h-3" />
              Share Profile
            </button>
          </div>
        ) : (
          <div className="flex gap-3 w-full max-w-xs">
            <button className="flex-1 py-2 bg-brand-primary rounded-xl font-bold text-sm text-white">Follow</button>
            <button 
              onClick={() => onStartChat && onStartChat(displayUser.uid)}
              className="flex-1 py-2 bg-black/5 border border-black/10 rounded-xl font-bold text-sm text-black"
            >
              Message
            </button>
            <button 
              onClick={handleShareProfile}
              className="p-2 bg-black/5 border border-black/10 rounded-xl text-black hover:bg-black/10 transition-colors"
            >
              <Share className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Highlights */}
      <div className="mb-8 overflow-x-auto no-scrollbar flex gap-4 px-2">
        {isOwnProfile && (
          <div className="flex flex-col items-center gap-2 shrink-0">
            <button 
              onClick={() => setIsCreatingHighlight(true)}
              className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center bg-black/5 hover:bg-black/10 transition-colors"
            >
              <Plus className="w-6 h-6 text-black/40" />
            </button>
            <span className="text-[10px] font-bold text-black/40">New</span>
          </div>
        )}
        {highlights.map(highlight => (
          <div key={highlight.id} className="flex flex-col items-center gap-2 shrink-0 relative group">
            <button 
              onClick={() => setSelectedHighlight(highlight)}
              className="w-16 h-16 rounded-full p-0.5 border border-black/10 overflow-hidden"
            >
              <img 
                src={highlight.coverUrl} 
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
            {isOwnProfile && (
              <button 
                onClick={() => setEditingHighlight(highlight)}
                className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center border border-black/5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Settings2 className="w-3 h-3 text-black" />
              </button>
            )}
            <span className="text-[10px] font-bold text-black/60 truncate w-16 text-center">{highlight.title}</span>
          </div>
        ))}
      </div>

      {/* Profile Tabs */}
      <div className="flex border-t border-black/5 mb-4">
        <button 
          onClick={() => setActiveProfileTab('posts')}
          className={cn(
            "flex-1 py-3 flex items-center justify-center transition-colors relative",
            activeProfileTab === 'posts' ? "text-brand-primary" : "text-black/20"
          )}
        >
          <Grid className="w-5 h-5" />
          {activeProfileTab === 'posts' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />}
        </button>
        <button 
          onClick={() => setActiveProfileTab('reels')}
          className={cn(
            "flex-1 py-3 flex items-center justify-center transition-colors relative",
            activeProfileTab === 'reels' ? "text-brand-primary" : "text-black/20"
          )}
        >
          <Video className="w-5 h-5" />
          {activeProfileTab === 'reels' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />}
        </button>
        <button 
          onClick={() => setActiveProfileTab('reposts')}
          className={cn(
            "flex-1 py-3 flex items-center justify-center transition-colors relative",
            activeProfileTab === 'reposts' ? "text-brand-primary" : "text-black/20"
          )}
        >
          <RefreshCw className="w-5 h-5" />
          {activeProfileTab === 'reposts' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />}
        </button>
        <button 
          onClick={() => setActiveProfileTab('collaborations')}
          className={cn(
            "flex-1 py-3 flex items-center justify-center transition-colors relative",
            activeProfileTab === 'collaborations' ? "text-brand-primary" : "text-black/20"
          )}
        >
          <Users className="w-5 h-5" />
          {activeProfileTab === 'collaborations' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div 
              key={post.id} 
              onClick={() => onPostClick(post)}
              className="aspect-[3/4] bg-black/5 rounded-sm overflow-hidden relative group cursor-pointer"
            >
              <img 
                src={post.type === 'video' ? `https://picsum.photos/seed/${post.id}/300/400` : post.url} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                <div className="flex items-center gap-1 text-white text-[10px] font-bold">
                  <Eye className="w-3 h-3" />
                  {post.viewsCount || 0}
                </div>
              </div>
              {post.type === 'video' && (
                <div className="absolute top-2 right-2">
                  <Video className="w-3 h-3 text-white fill-current" />
                </div>
              )}
              {post.repostOf && (
                <div className="absolute top-2 left-2">
                  <RefreshCw className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center py-12 text-black/40">
            <p>No {activeProfileTab} yet</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {(isCreatingHighlight || editingHighlight) && (
          <HighlightEditor 
            onClose={() => {
              setIsCreatingHighlight(false);
              setEditingHighlight(null);
            }}
            userPosts={userPosts}
            userProfile={userProfile}
            existingHighlight={editingHighlight || undefined}
          />
        )}
        {selectedHighlight && (
          <HighlightViewer 
            highlight={selectedHighlight}
            onClose={() => setSelectedHighlight(null)}
            allPosts={posts}
            isOwnProfile={isOwnProfile}
            onEdit={() => {
              setEditingHighlight(selectedHighlight);
              setSelectedHighlight(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const HighlightEditor = ({ onClose, userPosts, userProfile, existingHighlight }: { onClose: () => void; userPosts: Post[]; userProfile: any; existingHighlight?: Highlight }) => {
  const [title, setTitle] = useState(existingHighlight?.title || '');
  const [selectedStoryIds, setSelectedStoryIds] = useState<string[]>(existingHighlight?.storyIds || []);
  const [loading, setLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const toggleStory = (id: string) => {
    setSelectedStoryIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteDoc(doc(db, 'highlights', existingHighlight!.id));
      onClose();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'highlights');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim() || selectedStoryIds.length === 0) return;
    setLoading(true);
    try {
      const coverPost = userPosts.find(p => p.id === selectedStoryIds[0]);
      const data = {
        authorUid: userProfile.uid,
        title,
        coverUrl: coverPost?.type === 'video' ? `https://picsum.photos/seed/${coverPost.id}/300/400` : coverPost?.url,
        storyIds: selectedStoryIds,
        createdAt: existingHighlight ? existingHighlight.createdAt : serverTimestamp()
      };

      if (existingHighlight) {
        await updateDoc(doc(db, 'highlights', existingHighlight.id), data);
      } else {
        await addDoc(collection(db, 'highlights'), data);
      }
      onClose();
    } catch (err) {
      handleFirestoreError(err, existingHighlight ? OperationType.UPDATE : OperationType.CREATE, 'highlights');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="fixed inset-0 z-[160] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10 flex items-center justify-between">
        <button onClick={onClose} className="p-2 rounded-full bg-black/5">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold">{existingHighlight ? 'Edit Highlight' : 'New Highlight'}</h2>
        <button 
          onClick={handleSave}
          disabled={loading || !title.trim() || selectedStoryIds.length === 0}
          className="px-6 py-2 bg-brand-primary text-white rounded-full font-bold disabled:opacity-50"
        >
          {loading ? '...' : existingHighlight ? 'Save' : 'Add'}
        </button>
      </div>

      <div className="p-6">
        <input 
          type="text"
          placeholder="Highlight Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-2xl font-bold border-none focus:ring-0 placeholder:text-black/10"
        />
        {existingHighlight && (
          <div className="mt-4">
            {showDeleteConfirm ? (
              <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-xs font-bold text-red-600 flex-1">Delete this highlight?</p>
                <button 
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1 bg-white border border-red-200 rounded-lg text-[10px] font-bold text-red-600"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDelete}
                  className="px-3 py-1 bg-red-600 rounded-lg text-[10px] font-bold text-white"
                >
                  Delete
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="text-red-500 font-bold text-sm flex items-center gap-2 hover:opacity-70 transition-opacity"
              >
                <Trash2 className="w-4 h-4" />
                Delete Highlight
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-1 grid grid-cols-3 gap-1 no-scrollbar">
        {userPosts.map(post => (
          <div 
            key={post.id}
            onClick={() => toggleStory(post.id)}
            className="aspect-[3/4] relative cursor-pointer"
          >
            <img 
              src={post.type === 'video' ? `https://picsum.photos/seed/${post.id}/300/400` : post.url} 
              className={cn("w-full h-full object-cover transition-opacity", selectedStoryIds.includes(post.id) ? "opacity-50" : "opacity-100")}
              referrerPolicy="no-referrer"
            />
            {selectedStoryIds.includes(post.id) && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
                  <Plus className="w-5 h-5 rotate-45" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const HighlightViewer = ({ highlight, onClose, allPosts, isOwnProfile, onEdit }: { highlight: Highlight; onClose: () => void; allPosts: Post[]; isOwnProfile?: boolean; onEdit?: () => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const stories = highlight.storyIds.map(id => allPosts.find(p => p.id === id)).filter(Boolean) as Post[];

  useEffect(() => {
    if (stories.length === 0) return;
    const timer = setTimeout(() => {
      if (currentIndex < stories.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        onClose();
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, stories.length]);

  if (stories.length === 0) return null;

  const currentStory = stories[currentIndex];

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="fixed inset-0 z-[170] bg-black flex flex-col"
    >
      {/* Progress Bars */}
      <div className="absolute top-12 left-4 right-4 flex gap-1 z-10">
        {stories.map((_, idx) => (
          <div key={idx} className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: idx === currentIndex ? '100%' : idx < currentIndex ? '100%' : 0 }}
              transition={{ duration: idx === currentIndex ? 5 : 0, ease: 'linear' }}
              className="h-full bg-white"
            />
          </div>
        ))}
      </div>

      <div className="absolute top-16 left-4 right-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden">
            <img src={highlight.coverUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <span className="text-white font-bold text-sm">{highlight.title}</span>
        </div>
        <div className="flex items-center gap-2">
          {isOwnProfile && onEdit && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-2 text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <MoreHorizontal className="w-6 h-6" />
            </button>
          )}
          <button onClick={onClose} className="p-2 text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="flex-1 relative">
        <img 
          src={currentStory.type === 'video' ? `https://picsum.photos/seed/${currentStory.id}/600/1000` : currentStory.url} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Navigation Areas */}
        <div className="absolute inset-0 flex">
          <div 
            className="flex-1 h-full cursor-pointer" 
            onClick={() => currentIndex > 0 && setCurrentIndex(prev => prev - 1)}
          />
          <div 
            className="flex-1 h-full cursor-pointer" 
            onClick={() => currentIndex < stories.length - 1 ? setCurrentIndex(prev => prev + 1) : onClose()}
          />
        </div>
      </div>
    </motion.div>
  );
};

const MusicPicker = ({ onSelect, onBack }: { onSelect: (song: any) => void; onBack: () => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [trimmingSong, setTrimmingSong] = useState<any>(null);
  const [trimRange, setTrimRange] = useState([0, 15]); // 15 second clip

  const categories = ['All', 'Bollywood', 'Punjabi', 'Indie India', 'Romance', 'Devotional', 'Party'];

  const songs = [
    { id: '1', title: 'Kesariya', artist: 'Arijit Singh', duration: '4:28', cover: 'https://picsum.photos/seed/kesariya/100/100', category: 'Bollywood', language: 'Hindi' },
    { id: '2', title: 'Pasoori', artist: 'Ali Sethi & Shae Gill', duration: '3:44', cover: 'https://picsum.photos/seed/pasoori/100/100', category: 'Indie India', language: 'Punjabi' },
    { id: '3', title: 'Natu Natu', artist: 'M.M. Keeravani', duration: '3:36', cover: 'https://picsum.photos/seed/natu/100/100', category: 'Party', language: 'Telugu' },
    { id: '4', title: 'Raataan Lambiyan', artist: 'Jubin Nautiyal', duration: '3:50', cover: 'https://picsum.photos/seed/raataan/100/100', category: 'Romance', language: 'Hindi' },
    { id: '5', title: 'Brown Munde', artist: 'AP Dhillon', duration: '4:27', cover: 'https://picsum.photos/seed/brown/100/100', category: 'Punjabi', language: 'Punjabi' },
    { id: '6', title: 'Tum Hi Ho', artist: 'Arijit Singh', duration: '4:22', cover: 'https://picsum.photos/seed/tumhiho/100/100', category: 'Romance', language: 'Hindi' },
    { id: '7', title: 'Dilbar', artist: 'Neha Kakkar', duration: '3:04', cover: 'https://picsum.photos/seed/dilbar/100/100', category: 'Party', language: 'Hindi' },
    { id: '8', title: 'Bom Diggy Diggy', artist: 'Zack Knight', duration: '3:58', cover: 'https://picsum.photos/seed/bomdiggy/100/100', category: 'Party', language: 'Hindi' },
    { id: '9', title: 'Midnight City', artist: 'M83', duration: '4:03', cover: 'https://picsum.photos/seed/m83/100/100', category: 'Indie', language: 'English' },
    { id: '10', title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', cover: 'https://picsum.photos/seed/weeknd/100/100', category: 'Pop', language: 'English' },
  ];

  const filteredSongs = songs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         song.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || song.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (trimmingSong) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[130] bg-black flex flex-col"
      >
        <div className="p-6 pt-24 flex items-center justify-between text-white">
          <button onClick={() => setTrimmingSong(null)} className="p-2 rounded-full bg-white/10">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="font-bold">Trim Audio</h2>
          <button 
            onClick={() => onSelect({ ...trimmingSong, trimStart: trimRange[0], trimEnd: trimRange[1] })}
            className="px-6 py-2 bg-brand-primary rounded-full font-bold text-sm"
          >
            Done
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-12">
          <div className="w-48 h-48 rounded-3xl overflow-hidden shadow-2xl mb-8">
            <img src={trimmingSong.cover} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-2">{trimmingSong.title}</h3>
            <p className="text-white/60">{trimmingSong.artist}</p>
          </div>

          <div className="w-full space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
              <span>0:00</span>
              <span>{trimmingSong.duration}</span>
            </div>
            <div className="h-24 bg-white/5 rounded-2xl relative overflow-hidden flex items-center px-4">
              {/* Simulated Waveform */}
              <div className="flex items-end gap-1 w-full h-12">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-white/20 rounded-full" 
                    style={{ height: `${Math.random() * 100}%` }} 
                  />
                ))}
              </div>
              {/* Selection Overlay */}
              <div className="absolute inset-y-0 left-1/4 right-1/4 border-2 border-brand-primary bg-brand-primary/10 rounded-lg flex items-center justify-between px-2">
                <div className="w-1 h-8 bg-brand-primary rounded-full" />
                <div className="w-1 h-8 bg-brand-primary rounded-full" />
              </div>
            </div>
            <p className="text-center text-xs text-white/40">Drag to select 15s clip</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="fixed inset-0 z-[120] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="p-2 rounded-full bg-black/5 border border-black/10">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold">Select Music</h2>
            <p className="text-xs text-black/40">Licensed Indian & Global Hits</p>
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
          <input 
            type="text" 
            placeholder="Search songs, artists, languages..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/5 border border-black/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-primary transition-colors"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all",
                activeCategory === cat ? "bg-brand-primary text-white" : "bg-black/5 text-black/40 hover:bg-black/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {filteredSongs.map(song => (
          <button 
            key={song.id}
            onClick={() => setTrimmingSong(song)}
            className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-black/5 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg overflow-hidden relative">
                <img src={song.cover} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-4 h-4 text-white fill-current" />
                </div>
              </div>
              <div className="text-left">
                <div className="font-bold text-sm flex items-center gap-2">
                  {song.title}
                  <span className="text-[8px] px-1 bg-black/5 rounded text-black/40">{song.language}</span>
                </div>
                <div className="text-xs text-black/40">{song.artist}</div>
              </div>
            </div>
            <div className="text-[10px] font-mono text-black/20">{song.duration}</div>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

const CreateView = ({ isOffline, onPostCreated, userProfile, initialMode = 'reel' }: { isOffline: boolean, onPostCreated: () => void, userProfile: any, initialMode?: 'post' | 'story' | 'reel' | 'live' }) => {
  const [createMode, setCreateMode] = useState<'post' | 'story' | 'reel' | 'live'>(initialMode);
  const [step, setStep] = useState<'capture' | 'edit' | 'share'>('capture');
  const [caption, setCaption] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'image'>('image');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);
  
  // Editing state
  const [selectedSong, setSelectedSong] = useState<any>(null);
  const [showMusicPicker, setShowMusicPicker] = useState(false);
  const [stickers, setStickers] = useState<{ id: number; type: 'emoji' | 'mention' | 'hashtag' | 'location'; content: string; x: number; y: number; scale: number; rotate: number }[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('none');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showInteractivePicker, setShowInteractivePicker] = useState(false);
  const [interactiveType, setInteractiveType] = useState<'mention' | 'hashtag' | 'location' | null>(null);
  const [interactiveValue, setInteractiveValue] = useState('');
  const [showFilterPicker, setShowFilterPicker] = useState(false);
  const [showTimerPicker, setShowTimerPicker] = useState(false);
  const [selectedSpeed, setSelectedSpeed] = useState<number>(1);
  const [texts, setTexts] = useState<{ id: number; content: string; x: number; y: number; color: string; scale: number; rotate: number; hasBg: boolean }[]>([]);
  const [showTextInput, setShowTextInput] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [selectedElement, setSelectedElement] = useState<{ type: 'sticker' | 'text'; id: number } | null>(null);
  const [isFlashOn, setIsFlashOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  useEffect(() => {
    if (step === 'capture' && !previewUrl) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [step, previewUrl, facingMode]);

  const startCamera = async () => {
    try {
      stopCamera();
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
        audio: createMode !== 'post'
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const emojis = ['🔥', '✨', '❤️', '😂', '🙌', '🚀', '🌈', '🍕', '🎸', '📸', '💯', '🌟', '💎', '🦋', '⚡', '🍀'];
  const textColors = ['#FFFFFF', '#000000', '#FF3B30', '#FF9500', '#FFCC00', '#4CD964', '#5AC8FA', '#007AFF', '#5856D6', '#FF2D55'];
  const filters = [
    { name: 'Normal', filter: 'none' },
    { name: 'Clarendon', filter: 'contrast(1.2) saturate(1.35) brightness(1.1)' },
    { name: 'Gingham', filter: 'sepia(0.1) contrast(0.9) brightness(1.05) saturate(0.8)' },
    { name: 'Moon', filter: 'grayscale(1) contrast(1.1) brightness(1.1)' },
    { name: 'Lark', filter: 'brightness(1.1) contrast(0.9) saturate(1.2)' },
    { name: 'Reyes', filter: 'sepia(0.22) brightness(1.1) contrast(0.85) saturate(0.75)' },
    { name: 'Juno', filter: 'sepia(0.1) contrast(1.1) brightness(1.1) saturate(1.3)' },
    { name: 'Slumber', filter: 'sepia(0.25) contrast(0.9) brightness(1.05) saturate(0.6)' },
    { name: 'Crema', filter: 'sepia(0.15) contrast(0.95) brightness(1.1) saturate(0.9)' },
    { name: 'Ludwig', filter: 'contrast(1.1) brightness(1.05) saturate(1.1) sepia(0.05)' },
    { name: 'Aden', filter: 'sepia(0.2) contrast(0.9) brightness(1.1) saturate(0.85)' },
    { name: 'Perpetua', filter: 'hue-rotate(-10deg) brightness(1.1) saturate(1.1)' },
    { name: 'Lo-Fi', filter: 'contrast(1.5) saturate(1.1)' },
    { name: 'Hefe', filter: 'contrast(1.2) saturate(1.2) sepia(0.15)' },
    { name: 'Nashville', filter: 'sepia(0.2) contrast(1.2) brightness(1.05) hue-rotate(-15deg)' },
    { name: 'Vintage', filter: 'sepia(0.5) contrast(1.2)' },
    { name: 'Noir', filter: 'grayscale(1) brightness(0.8)' },
    { name: 'Vibrant', filter: 'saturate(1.8)' },
  ];
  const speeds = [0.5, 1, 1.5, 2, 3];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setMediaType(file.type.startsWith('video') ? 'video' : 'image');
      if (createMode === 'post') {
        setStep('share');
      } else {
        setStep('edit');
      }
    }
  };

  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.filter = activeFilter;
        ctx.drawImage(videoRef.current, 0, 0);
        const url = canvas.toDataURL('image/jpeg');
        setPreviewUrl(url);
        setMediaType('image');
        if (createMode === 'post') {
          setStep('share');
        } else if (createMode === 'live') {
          toggleLive();
        } else {
          setStep('edit');
        }
      }
    } else {
      // Fallback for simulation if camera fails
      setPreviewUrl('https://picsum.photos/seed/capture/1080/1920');
      setMediaType('image');
      if (createMode === 'post') {
        setStep('share');
      } else if (createMode === 'live') {
        toggleLive();
      } else {
        setStep('edit');
      }
    }
  };

  const addSticker = (type: 'emoji' | 'mention' | 'hashtag' | 'location', content: string) => {
    const id = Date.now();
    setStickers([...stickers, { 
      id, 
      type,
      content, 
      x: 50, 
      y: 50,
      scale: 1,
      rotate: 0
    }]);
    setSelectedElement({ type: 'sticker', id });
    setShowEmojiPicker(false);
    setShowInteractivePicker(false);
    setInteractiveType(null);
    setInteractiveValue('');
  };

  const removeSticker = (id: number) => {
    setStickers(stickers.filter(s => s.id !== id));
    if (selectedElement?.id === id) setSelectedElement(null);
  };

  const addText = () => {
    if (!currentText.trim()) return;
    const id = Date.now();
    setTexts([...texts, {
      id,
      content: currentText,
      x: 50,
      y: 50,
      color: '#FFFFFF',
      scale: 1,
      rotate: 0,
      hasBg: false
    }]);
    setSelectedElement({ type: 'text', id });
    setCurrentText('');
    setShowTextInput(false);
  };

  const removeText = (id: number) => {
    setTexts(texts.filter(t => t.id !== id));
    if (selectedElement?.id === id) setSelectedElement(null);
  };

  const updateElement = (id: number, type: 'sticker' | 'text', updates: any) => {
    if (type === 'sticker') {
      setStickers(stickers.map(s => s.id === id ? { ...s, ...updates } : s));
    } else {
      setTexts(texts.map(t => t.id === id ? { ...t, ...updates } : t));
    }
  };

  const handlePost = async () => {
    if ((!previewUrl && createMode !== 'live') || isPosting) return;

    setIsPosting(true);
    try {
      const newPost = {
        mode: createMode,
        type: mediaType,
        caption,
        url: previewUrl,
        song: selectedSong,
        stickers,
        texts,
        filter: activeFilter,
        speed: selectedSpeed,
        author: userProfile.username,
        authorUid: userProfile.uid,
        authorAvatar: userProfile.avatarUrl || userProfile.avatar,
        likes: 0,
        comments: 0,
        createdAt: serverTimestamp()
      };

      if (isOffline) {
        await addToOfflineQueue({
          type: 'post',
          payload: newPost
        });
        // alert("Post saved to Vault. It will sync when you're back online!");
      } else {
        await addDoc(collection(db, 'posts'), newPost);
      }
      
      resetState();
      onPostCreated();
    } catch (err) {
      console.error("Post failed", err);
      handleFirestoreError(err, OperationType.CREATE, 'posts');
    } finally {
      setIsPosting(false);
    }
  };

  const resetState = () => {
    setCaption('');
    setPreviewUrl(null);
    setSelectedSong(null);
    setStickers([]);
    setTexts([]);
    setActiveFilter('none');
    setSelectedSpeed(1);
    setStep('capture');
    if (isLive) toggleLive();
  };

  const toggleLive = () => {
    if (!isLive) {
      setIsLive(true);
      setLiveViewers(Math.floor(Math.random() * 100) + 50);
      const interval = setInterval(() => {
        setLiveViewers(prev => prev + Math.floor(Math.random() * 10) - 4);
      }, 3000);
      (window as any)._liveInterval = interval;
    } else {
      setIsLive(false);
      clearInterval((window as any)._liveInterval);
    }
  };

  const modes = [
    { id: 'post', label: 'POST' },
    { id: 'story', label: 'STORY' },
    { id: 'reel', label: 'REEL' },
    { id: 'live', label: 'LIVE' },
  ];

  return (
    <div className="fixed inset-0 z-[60] bg-black overflow-hidden flex flex-col">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-50">
        <button onClick={onPostCreated} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
          <X className="w-6 h-6" />
        </button>
        
        {step === 'capture' && (
          <div className="flex items-center gap-4">
            <button onClick={() => setIsFlashOn(!isFlashOn)} className={cn("p-2 rounded-full transition-colors", isFlashOn ? "bg-yellow-400 text-black" : "bg-black/20 backdrop-blur-md text-white")}>
              <Zap className="w-5 h-5" />
            </button>
            <button className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        )}

        {step === 'edit' && (
          <div className="flex items-center gap-4">
            <button onClick={() => setShowMusicPicker(true)} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Music className="w-5 h-5" />
            </button>
            <button onClick={() => setShowEmojiPicker(true)} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Smile className="w-5 h-5" />
            </button>
            <button onClick={() => setShowTextInput(true)} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Type className="w-5 h-5" />
            </button>
            <button onClick={() => setShowFilterPicker(true)} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Filter className="w-5 h-5" />
            </button>
            <button 
              onClick={() => {
                if (createMode === 'story') handlePost();
                else setStep('share');
              }} 
              className="px-4 py-2 bg-white text-black rounded-full font-bold text-sm flex items-center gap-2"
            >
              {createMode === 'story' ? 'Share' : 'Next'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 'share' && (
          <button onClick={() => setStep('edit')} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Main View Area */}
      <div className="flex-1 relative">
        {step === 'capture' && (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center relative overflow-hidden">
            {/* Real Camera Feed */}
            <video 
              ref={videoRef}
              autoPlay 
              playsInline 
              muted 
              className={cn(
                "absolute inset-0 w-full h-full object-cover",
                facingMode === 'user' && "scale-x-[-1]"
              )}
              style={{ filter: activeFilter }}
            />
            
            {createMode === 'live' && isLive && (
              <div className="absolute inset-0 z-10">
                <div className="absolute top-20 left-6 flex items-center gap-2">
                  <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 animate-pulse">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    LIVE
                  </div>
                  <div className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {liveViewers}
                  </div>
                </div>
                <div className="absolute bottom-32 left-6 right-6 space-y-2">
                  <div className="flex items-center gap-2 bg-black/20 p-2 rounded-lg w-fit">
                    <div className="w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center text-[8px] font-bold text-brand-primary">JD</div>
                    <p className="text-[10px] text-white"><span className="font-bold">@johndoe</span> joined</p>
                  </div>
                </div>
              </div>
            )}

            {/* Side Tools (Capture Mode) */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-20">
              <button onClick={() => setShowFilterPicker(true)} className="flex flex-col items-center gap-1 text-white">
                <div className="p-2 bg-black/20 backdrop-blur-md rounded-full"><Filter className="w-5 h-5" /></div>
                <span className="text-[10px] font-medium">Effects</span>
              </button>
              {createMode === 'reel' && (
                <>
                  <button onClick={() => setShowMusicPicker(true)} className="flex flex-col items-center gap-1 text-white">
                    <div className="p-2 bg-black/20 backdrop-blur-md rounded-full"><Music className="w-5 h-5" /></div>
                    <span className="text-[10px] font-medium">Audio</span>
                  </button>
                  <button onClick={() => setShowTimerPicker(true)} className="flex flex-col items-center gap-1 text-white">
                    <div className="p-2 bg-black/20 backdrop-blur-md rounded-full"><Timer className="w-5 h-5" /></div>
                    <span className="text-[10px] font-medium">Timer</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
        {step === 'edit' && previewUrl && (
          <div className="w-full h-full bg-black relative flex items-center justify-center overflow-hidden">
            <div className="w-full h-full transition-all duration-500" style={{ filter: activeFilter }}>
              {mediaType === 'video' ? (
                <video src={previewUrl} autoPlay loop muted className="w-full h-full object-cover" />
              ) : (
                <img src={previewUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              )}
            </div>

            {/* Stickers & Texts */}
            <div className="absolute inset-0 pointer-events-none">
              {stickers.map(sticker => (
                <motion.div
                  key={sticker.id}
                  drag
                  dragMomentum={false}
                  onDragEnd={(_, info) => {
                    const rect = (document.querySelector('.relative.w-full.h-full') as HTMLElement)?.getBoundingClientRect();
                    if (rect) {
                      const x = ((info.point.x - rect.left) / rect.width) * 100;
                      const y = ((info.point.y - rect.top) / rect.height) * 100;
                      updateElement(sticker.id, 'sticker', { x, y });
                    }
                  }}
                  className="absolute pointer-events-auto cursor-move"
                  style={{ left: `${sticker.x}%`, top: `${sticker.y}%`, transform: `translate(-50%, -50%) scale(${sticker.scale}) rotate(${sticker.rotate}deg)` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedElement({ type: 'sticker', id: sticker.id });
                  }}
                >
                  {sticker.type === 'emoji' ? (
                    <span className="text-6xl drop-shadow-lg">{sticker.content}</span>
                  ) : (
                    <div className={cn(
                      "px-4 py-2 rounded-lg font-bold text-lg shadow-xl",
                      sticker.type === 'mention' ? "bg-white text-brand-primary" :
                      sticker.type === 'hashtag' ? "bg-brand-primary text-white" : "bg-white text-black"
                    )}>
                      {sticker.type === 'mention' ? '@' : sticker.type === 'hashtag' ? '#' : '📍'} {sticker.content}
                    </div>
                  )}
                </motion.div>
              ))}

              {texts.map(text => (
                <motion.div
                  key={text.id}
                  drag
                  dragMomentum={false}
                  className="absolute pointer-events-auto cursor-move"
                  style={{ left: `${text.x}%`, top: `${text.y}%`, transform: `translate(-50%, -50%) scale(${text.scale}) rotate(${text.rotate}deg)` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedElement({ type: 'text', id: text.id });
                  }}
                >
                  <div className={cn(
                    "px-4 py-2 rounded-lg font-display font-black text-3xl text-center",
                    text.hasBg ? "bg-white" : "bg-transparent"
                  )} style={{ color: text.color }}>
                    {text.content}
                  </div>
                </motion.div>
              ))}
            </div>

            {selectedSong && (
              <div className="absolute bottom-32 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-white border border-white/20">
                <Music className="w-4 h-4 animate-spin-slow" />
                <span className="text-xs font-bold">{selectedSong.title} - {selectedSong.artist}</span>
              </div>
            )}
          </div>
        )}

        {step === 'share' && (
          <div className="w-full h-full bg-white p-6 pt-24 space-y-8 overflow-y-auto">
            <div className="flex gap-4">
              <div className="w-24 aspect-[3/4] bg-neutral-100 rounded-xl overflow-hidden shrink-0">
                {mediaType === 'video' ? (
                  <video src={previewUrl!} className="w-full h-full object-cover" />
                ) : (
                  <img src={previewUrl!} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                )}
              </div>
              <textarea
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm resize-none h-24"
              />
            </div>

            <div className="space-y-4">
              <button className="w-full flex items-center justify-between py-4 border-b border-neutral-100">
                <span className="text-sm font-medium">Tag people</span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </button>
              <button className="w-full flex items-center justify-between py-4 border-b border-neutral-100">
                <span className="text-sm font-medium">Add location</span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </button>
              <button className="w-full flex items-center justify-between py-4 border-b border-neutral-100">
                <span className="text-sm font-medium">Add music</span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </button>
            </div>

            <div className="pt-8">
              <button
                onClick={handlePost}
                disabled={isPosting}
                className="w-full py-4 bg-brand-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand-primary/20 disabled:opacity-50"
              >
                {isPosting ? 'Sharing...' : 'Share'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls (Capture Mode) */}
      {step === 'capture' && (
        <div className="p-8 pb-12 flex flex-col items-center gap-8 bg-gradient-to-t from-black/80 to-transparent">
          <div className="w-full flex items-center justify-between px-4">
            <label className="cursor-pointer">
              <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
              <div className="w-10 h-10 rounded-lg border-2 border-white overflow-hidden bg-neutral-800">
                <img src="https://picsum.photos/seed/gallery/100/100" className="w-full h-full object-cover" />
              </div>
            </label>

            <button 
              onClick={handleCapture}
              className="relative group"
            >
              <div className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center transition-transform group-active:scale-90">
                <div className={cn(
                  "w-16 h-16 rounded-full transition-all",
                  createMode === 'live' ? "bg-red-600" : "bg-white"
                )} />
              </div>
            </button>
            <button onClick={toggleCamera} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
              <RefreshCw className="w-6 h-6" />
            </button>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar px-4 w-full justify-center">
            {modes.map(mode => (
              <button
                key={mode.id}
                onClick={() => setCreateMode(mode.id as any)}
                className={cn(
                  "text-xs font-black tracking-widest transition-all whitespace-nowrap",
                  createMode === mode.id ? "text-white scale-110" : "text-white/40"
                )}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Overlays */}
      <AnimatePresence>
        {showMusicPicker && (
          <MusicPicker 
            onBack={() => setShowMusicPicker(false)} 
            onSelect={(song) => {
              setSelectedSong(song);
              setShowMusicPicker(false);
            }} 
          />
        )}
        
        {showEmojiPicker && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed inset-x-0 bottom-0 z-[100] bg-white rounded-t-[2.5rem] p-8 pb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl">Stickers</h3>
              <button onClick={() => setShowEmojiPicker(false)} className="p-2 bg-neutral-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {emojis.map(emoji => (
                <button key={emoji} onClick={() => addSticker('emoji', emoji)} className="text-4xl hover:scale-110 transition-transform">
                  {emoji}
                </button>
              ))}
              <button onClick={() => { setShowEmojiPicker(false); setShowInteractivePicker(true); setInteractiveType('mention'); }} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center font-bold text-brand-primary">@</div>
                <span className="text-[10px] font-medium">Mention</span>
              </button>
              <button onClick={() => { setShowEmojiPicker(false); setShowInteractivePicker(true); setInteractiveType('hashtag'); }} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center font-bold text-brand-primary">#</div>
                <span className="text-[10px] font-medium">Hashtag</span>
              </button>
              <button onClick={() => { setShowEmojiPicker(false); setShowInteractivePicker(true); setInteractiveType('location'); }} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center font-bold text-brand-primary">📍</div>
                <span className="text-[10px] font-medium">Location</span>
              </button>
            </div>
          </motion.div>
        )}

        {showInteractivePicker && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8">
              <h3 className="font-bold text-xl mb-6 capitalize">Add {interactiveType}</h3>
              <input
                autoFocus
                type="text"
                placeholder={interactiveType === 'mention' ? "Username" : interactiveType === 'hashtag' ? "Hashtag" : "Location"}
                value={interactiveValue}
                onChange={(e) => setInteractiveValue(e.target.value)}
                className="w-full bg-neutral-100 border-none rounded-2xl px-6 py-4 mb-6 focus:ring-2 focus:ring-brand-primary"
              />
              <div className="flex gap-4">
                <button onClick={() => setShowInteractivePicker(false)} className="flex-1 py-4 bg-neutral-100 rounded-2xl font-bold">Cancel</button>
                <button onClick={() => addSticker(interactiveType!, interactiveValue)} className="flex-1 py-4 bg-brand-primary text-white rounded-2xl font-bold">Add</button>
              </div>
            </div>
          </motion.div>
        )}

        {showTextInput && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex gap-2">
                {textColors.map(color => (
                  <button
                    key={color}
                    onClick={() => setCurrentText(prev => prev)} // Placeholder for color selection logic
                    className="w-8 h-8 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <button onClick={addText} className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm">Done</button>
            </div>
            <textarea
              autoFocus
              placeholder="Type something..."
              value={currentText}
              onChange={(e) => setCurrentText(e.target.value)}
              className="w-full flex-1 bg-transparent border-none text-white text-4xl font-black text-center focus:ring-0 resize-none"
            />
          </motion.div>
        )}

        {showFilterPicker && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed inset-x-0 bottom-0 z-[100] bg-white rounded-t-[2.5rem] p-8 pb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl">Filters</h3>
              <button onClick={() => setShowFilterPicker(false)} className="p-2 bg-neutral-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
              {filters.map(filter => (
                <button
                  key={filter.name}
                  onClick={() => {
                    setActiveFilter(filter.filter);
                    setShowFilterPicker(false);
                  }}
                  className="flex flex-col items-center gap-2 shrink-0"
                >
                  <div className={cn("w-20 h-20 rounded-2xl bg-neutral-100 overflow-hidden border-2", activeFilter === filter.filter ? "border-brand-primary" : "border-transparent")}>
                    <img src="https://picsum.photos/seed/filter/100/100" className="w-full h-full object-cover" style={{ filter: filter.filter }} />
                  </div>
                  <span className="text-xs font-medium">{filter.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MessagingView = ({ 
  onBack, 
  onUserClick, 
  userProfile,
  pendingChatUid,
  onChatStarted
}: { 
  onBack: () => void; 
  onUserClick: (u: string) => void; 
  userProfile: any;
  pendingChatUid?: string | null;
  onChatStarted?: () => void;
}) => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [isVanishMode, setIsVanishMode] = useState(false);
  const [isNewMessageModalOpen, setIsNewMessageModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [userNote, setUserNote] = useState<{ text: string; song?: string } | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [selectedSong, setSelectedSong] = useState<string | null>(null);

  const handleSaveNote = () => {
    if (!noteInput.trim()) {
      setUserNote(null);
    } else {
      setUserNote({ text: noteInput, song: selectedSong || undefined });
    }
    setIsNoteModalOpen(false);
  };

  const [messages, setMessages] = useState<any[]>([]);
  const [chats, setChats] = useState<any[]>([]);

  useEffect(() => {
    if (!userProfile.uid) return;

    const q = query(
      collection(db, 'chats'),
      where('participants', 'array-contains', userProfile.uid),
      orderBy('lastMessageTime', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const chatsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        user: (doc.data().participants as string[]).find(p => p !== userProfile.uid) || 'Unknown'
      }));
      setChats(chatsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'chats');
    });

    return () => unsubscribe();
  }, [userProfile.uid]);

  useEffect(() => {
    if (!activeChatId) {
      setMessages([]);
      return;
    }

    const q = query(
      collection(db, 'chats', activeChatId, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messagesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(messagesData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `chats/${activeChatId}/messages`);
    });

    return () => unsubscribe();
  }, [activeChatId]);

  const handleSendMessage = async () => {
    if (!messageText.trim() || !activeChatId) return;

    const text = messageText;
    setMessageText('');

    try {
      await addDoc(collection(db, 'chats', activeChatId, 'messages'), {
        senderUid: userProfile.uid,
        text,
        createdAt: serverTimestamp()
      });

      await updateDoc(doc(db, 'chats', activeChatId), {
        lastMessage: text,
        lastMessageTime: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `chats/${activeChatId}/messages`);
    }
  };

  const startChat = async (targetUserUid: string) => {
    // Check if chat already exists
    const existingChat = chats.find(c => c.participants.includes(targetUserUid));
    if (existingChat) {
      setActiveChatId(existingChat.id);
      setActiveChat(existingChat.user);
      setIsNewMessageModalOpen(false);
      if (onChatStarted) onChatStarted();
      return;
    }

    // Create new chat
    try {
      const chatRef = await addDoc(collection(db, 'chats'), {
        participants: [userProfile.uid, targetUserUid],
        lastMessage: '',
        lastMessageTime: serverTimestamp(),
        createdAt: serverTimestamp()
      });
      setActiveChatId(chatRef.id);
      setActiveChat(targetUserUid); // Temporary, will be updated by listener
      setIsNewMessageModalOpen(false);
      if (onChatStarted) onChatStarted();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'chats');
    }
  };

  useEffect(() => {
    if (pendingChatUid && chats.length > 0) {
      startChat(pendingChatUid);
    }
  }, [pendingChatUid, chats]);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className={cn(
        "fixed inset-0 z-[140] flex flex-col transition-colors duration-500",
        isVanishMode ? "bg-black text-white" : "bg-white text-black"
      )}
    >
      <div className={cn(
        "p-6 pt-24 border-b flex items-center justify-between",
        isVanishMode ? "border-white/10" : "border-black/10"
      )}>
        <div className="flex items-center gap-4">
          <button 
            onClick={activeChat ? () => setActiveChat(null) : onBack} 
            className={cn(
              "p-2 rounded-full border transition-colors",
              isVanishMode ? "bg-white/5 border-white/10 text-white" : "bg-black/5 border-black/10 text-black"
            )}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold">{activeChat ? `@${activeChat}` : 'Messages'}</h2>
            <p className={cn("text-xs", isVanishMode ? "text-white/40" : "text-black/40")}>
              {activeChat ? (isVanishMode ? 'Vanish Mode Active' : 'Active now') : 'Your conversations'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeChat && (
            <button 
              onClick={() => setIsVanishMode(!isVanishMode)}
              className={cn(
                "p-2 rounded-full transition-all",
                isVanishMode ? "bg-brand-primary text-white" : "bg-black/5 text-black/40"
              )}
            >
              <Zap className="w-6 h-6" />
            </button>
          )}
          {!activeChat && (
            <button 
              onClick={() => setIsNewMessageModalOpen(true)}
              className="p-2 rounded-full bg-brand-primary/10 text-brand-primary"
            >
              <PlusSquare className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {activeChat ? (
          <div className="flex flex-col h-full p-6">
            <div className="flex-1 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={cn("flex flex-col", msg.senderUid === userProfile.uid ? "items-end" : "items-start")}>
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={cn(
                      "max-w-[80%] p-4 rounded-2xl text-sm font-medium",
                      msg.senderUid === userProfile.uid 
                        ? (isVanishMode ? "bg-white/10 text-white border border-white/20" : "bg-brand-primary text-white") 
                        : (isVanishMode ? "bg-white/5 text-white border border-white/5" : "bg-black/5 text-black"),
                      msg.senderUid === userProfile.uid ? "rounded-tr-none" : "rounded-tl-none"
                    )}
                  >
                    {msg.text}
                  </motion.div>
                  <span className={cn("text-[8px] mt-1 uppercase font-bold", isVanishMode ? "text-white/20" : "text-black/20")}>
                    {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={isVanishMode ? "Vanish Mode Message..." : "Type a message..."} 
                  className={cn(
                    "w-full border rounded-2xl px-6 py-4 text-sm focus:outline-none transition-all",
                    isVanishMode 
                      ? "bg-white/5 border-white/10 text-white focus:border-white/40" 
                      : "bg-black/5 border-black/10 text-black focus:border-brand-primary"
                  )}
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <button className={cn("p-1", isVanishMode ? "text-white/40" : "text-black/40")}>
                    <Camera className="w-5 h-5" />
                  </button>
                  <button className={cn("p-1", isVanishMode ? "text-white/40" : "text-black/40")}>
                    <Mic className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <button 
                onClick={handleSendMessage}
                className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
                  isVanishMode ? "bg-white text-black" : "bg-brand-primary text-white shadow-lg shadow-brand-primary/20"
                )}
              >
                <Zap className={cn("w-6 h-6", !isVanishMode && "fill-current")} />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Notes Section */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              <div className="flex flex-col items-center gap-2 min-w-[70px]">
                <div className="relative">
                  <button 
                    onClick={() => {
                      setNoteInput(userNote?.text || '');
                      setSelectedSong(userNote?.song || null);
                      setIsNoteModalOpen(true);
                    }}
                    className="w-16 h-16 rounded-full bg-black/5 border-2 border-dashed border-black/10 flex items-center justify-center group overflow-hidden"
                  >
                    <div className="w-full h-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-xl">
                      {userProfile.avatarUrl ? (
                        <img src={userProfile.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        userProfile.avatar
                      )}
                    </div>
                    {userNote && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Plus className="w-6 h-6 text-white" />
                      </div>
                    )}
                  </button>
                  {userNote ? (
                    <div className="absolute -top-2 -left-2 max-w-[100px] bg-white border border-black/5 shadow-xl rounded-2xl p-2 text-[10px] font-medium animate-in zoom-in duration-300">
                      <p className="line-clamp-2 leading-tight">{userNote.text}</p>
                      {userNote.song && (
                        <div className="flex items-center gap-1 mt-1 text-brand-primary font-bold truncate">
                          <Music2 className="w-2 h-2" />
                          <span className="truncate">{userNote.song}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="absolute -top-2 -left-2 bg-white border border-black/5 shadow-lg rounded-full px-2 py-1 text-[8px] font-bold text-black/40">
                      Note...
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-bold text-black/40">Your Note</span>
              </div>

              {/* friendNotes would be fetched from Firestore in a real app */}
              {[]}
            </div>

            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full bg-black/5 border border-black/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>
            {chats.map(chat => (
              <button 
                key={chat.id} 
                onClick={() => {
                  setActiveChatId(chat.id);
                  setActiveChat(chat.user);
                }}
                className="w-full flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-brand-primary overflow-hidden border-2 border-transparent group-hover:border-brand-primary transition-all">
                    <img 
                      src={`https://picsum.photos/seed/${chat.user}/100/100`} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-black flex items-center gap-2">
                      @{chat.user}
                      {chat.unread && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                    </div>
                    <div className={cn("text-xs truncate w-48", chat.unread ? "text-black font-bold" : "text-black/40")}>
                      {chat.lastMessage || 'No messages yet'}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-black/20 font-mono">
                  {chat.lastMessageTime?.toDate ? chat.lastMessageTime.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Note Modal */}
      <AnimatePresence>
        {isNoteModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setIsNoteModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-brand-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-4 text-brand-primary">
                  <MessageSquare className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold">Share a Note</h3>
                <p className="text-sm text-black/40">Friends can see your note for 24 hours.</p>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <textarea 
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value.slice(0, 60))}
                    placeholder="What's on your mind?..."
                    className="w-full bg-black/5 border border-black/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-brand-primary transition-all resize-none h-24"
                  />
                  <span className="absolute bottom-3 right-3 text-[10px] font-bold text-black/20">
                    {noteInput.length}/60
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold text-black/40 uppercase tracking-widest">Add a Song</p>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {['Kesariya', 'Pasoori', 'Brown Munde', 'Raataan Lambiyan', 'Natu Natu', 'Golden Hour'].map(song => (
                      <button 
                        key={song}
                        onClick={() => setSelectedSong(selectedSong === song ? null : song)}
                        className={cn(
                          "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2",
                          selectedSong === song 
                            ? "bg-brand-primary text-white" 
                            : "bg-black/5 text-black/40 hover:bg-black/10"
                        )}
                      >
                        <Music2 className="w-3 h-3" />
                        {song}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button 
                  onClick={() => setIsNoteModalOpen(false)}
                  className="flex-1 py-4 rounded-2xl bg-black/5 text-sm font-bold text-black/40"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveNote}
                  className="flex-1 py-4 rounded-2xl bg-brand-primary text-white text-sm font-bold shadow-lg shadow-brand-primary/20"
                >
                  Share
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* New Message Modal */}
      <AnimatePresence>
        {isNewMessageModalOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-[150] bg-white flex flex-col"
          >
            <div className="p-6 pt-24 border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setIsNewMessageModalOpen(false)} className="p-2 rounded-full bg-black/5 border border-black/10">
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-bold">New Message</h2>
              </div>
              <button className="text-brand-primary font-bold">Chat</button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-sm text-black/40">To:</span>
                <input 
                  type="text" 
                  placeholder="Search users..." 
                  className="flex-1 text-sm focus:outline-none"
                  autoFocus
                />
              </div>
              <div className="space-y-6">
                <p className="text-xs font-bold text-black/20 uppercase tracking-widest">Suggested</p>
                {['travel_bug', 'foodie_life', 'tech_guru'].map(user => (
                  <button 
                    key={user}
                    onClick={() => {
                      setActiveChat(user);
                      setIsNewMessageModalOpen(false);
                    }}
                    className="w-full flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center font-bold text-black/40">
                      {user[0].toUpperCase()}
                    </div>
                    <div className="text-left">
                      <div className="font-bold">@{user}</div>
                      <div className="text-xs text-black/40">Suggested for you</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const ActivitiesOverlay = ({ activities, onClose, onUserClick }: { activities: any[], onClose: () => void, onUserClick: (u: string) => void }) => {
  return (
    <motion.div 
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      className="fixed inset-0 z-[145] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 rounded-full bg-black/5 border border-black/10">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold">Notifications</h2>
            <p className="text-xs text-black/40">Recent notifications</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {activities.length > 0 ? (
          activities.map(activity => (
            <div key={`activity-${activity.id}`} className="flex items-center gap-4 p-4 rounded-2xl bg-black/5 border border-black/10 group hover:border-brand-primary transition-all">
              <button 
                onClick={() => {
                  onUserClick(activity.user);
                  onClose();
                }}
                className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-brand-primary overflow-hidden"
              >
                <img 
                  src={`https://picsum.photos/seed/${activity.user}/100/100`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
              <div className="flex-1">
                <p className="text-sm text-black">
                  <button 
                    onClick={() => {
                      onUserClick(activity.user);
                      onClose();
                    }} 
                    className="font-bold hover:text-brand-primary transition-colors"
                  >
                    @{activity.user}
                  </button> 
                  {' '}
                  {activity.type === 'like' ? 'liked your post' : 
                   activity.type === 'follow' ? 'started following you' : 
                   activity.type === 'comment' ? 'commented on your post' : 
                   'mentioned you in a post'} 
                  {' '}
                  <span className="font-bold text-brand-primary">{activity.target}</span>
                </p>
                <p className="text-[10px] text-black/40 mt-1">{activity.time}</p>
              </div>
              {activity.type === 'follow' && (
                <button className="px-4 py-2 rounded-full bg-brand-primary text-white text-[10px] font-bold">Follow</button>
              )}
            </div>
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12">
            <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-10 h-10 text-black/20" />
            </div>
            <h3 className="font-bold text-black">No notifications yet</h3>
            <p className="text-sm text-black/40">When someone likes or comments on your posts, you'll see it here.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const HomeView = ({ isOffline, onUserClick, onOpenMessages, userProfile, onAddStory, onScroll }: { isOffline: boolean, onUserClick: (username: string) => void, onOpenMessages: () => void, userProfile: any, onAddStory: () => void, onScroll?: (e: React.UIEvent<HTMLDivElement>) => void }) => {

  const [newReels, setNewReels] = useState<Post[]>([]);
  const [feed, setFeed] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (!isOffline) {
          const [reelsRes, feedRes] = await Promise.all([
            fetch('/api/new-reels'),
            fetch('/api/posts')
          ]);
          setNewReels(await reelsRes.json());
          setFeed(await feedRes.json());
        } else {
          const cached = await getCachedContent();
          setFeed(cached.map(c => c.data));
        }
      } catch (err) {
        console.error("Failed to fetch home data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isOffline]);

  return (
    <div onScroll={onScroll} className="h-full w-full p-6 pt-24 overflow-y-auto no-scrollbar pb-24 bg-white">
      {/* Stories */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-xl font-bold text-black">Stories</h3>
          </div>
          <button className="text-xs font-bold text-brand-primary">Watch All</button>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {/* Your Story */}
          <div className="flex flex-col items-center gap-2">
            <button 
              onClick={onAddStory}
              className="w-20 h-20 rounded-full bg-black/5 border-2 border-dashed border-black/10 flex items-center justify-center group relative overflow-hidden"
            >
              <div className="w-full h-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-xl">
                {userProfile.avatarUrl ? (
                  <img src={userProfile.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  userProfile.avatar
                )}
              </div>
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-brand-primary rounded-full border-2 border-white flex items-center justify-center shadow-lg">
                <Plus className="w-3 h-3 text-white" />
              </div>
            </button>
            <span className="text-[10px] font-bold text-black/40">Your Story</span>
          </div>

          {newReels.map(reel => (
            <div key={`reel-${reel.id}`} className="flex flex-col items-center gap-2">
              <button 
                onClick={() => onUserClick(reel.author)}
                className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent p-1"
              >
                <div className="w-full h-full rounded-full border-2 border-white overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${reel.author}/100/100`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
              <button onClick={() => onUserClick(reel.author)} className="text-[10px] font-bold text-black/60 truncate w-20 text-center hover:text-brand-primary transition-colors">@{reel.author}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Suggestions */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl font-bold text-black">Suggestions</h3>
          <button className="text-xs font-bold text-brand-primary">View More</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {['TechTalk', 'ArtVibes', 'CodeMasters', 'Nature'].map((space) => (
            <div key={space} className="min-w-[140px] p-4 rounded-2xl bg-black/5 border border-black/10 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center font-bold mb-2 text-white">
                {space[0]}
              </div>
              <h4 className="text-xs font-bold mb-1 text-black">r/{space}</h4>
              <button className="mt-2 px-3 py-1 bg-black text-white rounded-full text-[10px] font-bold">Join</button>
            </div>
          ))}
        </div>
      </section>

      {/* Anonymous Feed Section */}
      <section className="grid grid-cols-2 gap-3">
        {feed.map(post => (
          <motion.div 
            key={`feed-${post.id}`} 
            whileHover={{ scale: 0.98 }}
            className="aspect-[3/4] rounded-2xl overflow-hidden bg-black/5 border border-black/10 relative group"
          >
            <img 
              src={post.type === 'video' ? `https://picsum.photos/seed/${post.id}/400/600` : post.url} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent flex flex-col justify-end p-3">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => onUserClick(post.author)}
                  className="w-5 h-5 rounded-full bg-brand-primary/20 flex items-center justify-center text-[8px] font-bold text-brand-primary overflow-hidden"
                >
                  {post.author === userProfile.username ? (
                    userProfile.avatarUrl ? (
                      <img src={userProfile.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      userProfile.avatar
                    )
                  ) : (
                    <img 
                      src={`https://picsum.photos/seed/${post.author}/50/50`} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </button>
                <button onClick={() => onUserClick(post.author)} className="text-[10px] font-bold truncate hover:text-brand-primary transition-colors text-black">@{post.author}</button>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

const DiscoverView = ({ isOffline, onUserClick, onPostClick, userProfile, onScroll }: { isOffline: boolean, onUserClick: (username: string) => void, onPostClick: (post: Post) => void, userProfile: any, onScroll?: (e: React.UIEvent<HTMLDivElement>) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<{ users: any[], posts: any[] }>({ users: [], posts: [] });
  const [trending, setTrending] = useState<Post[]>([]);
  const [searching, setSearching] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('India (All)');

  const regions = ['India (All)', 'Punjab', 'Maharashtra', 'Tamil Nadu', 'West Bengal'];

  const regionalSongs: Record<string, any[]> = {
    'India (All)': [
      { id: '1', title: 'Kesariya', artist: 'Arijit Singh', cover: 'https://picsum.photos/seed/kesariya/100/100' },
      { id: '2', title: 'Pasoori', artist: 'Ali Sethi', cover: 'https://picsum.photos/seed/pasoori/100/100' },
      { id: '3', title: 'Brown Munde', artist: 'AP Dhillon', cover: 'https://picsum.photos/seed/brown/100/100' },
      { id: '4', title: 'Natu Natu', artist: 'M.M. Keeravani', cover: 'https://picsum.photos/seed/natu/100/100' },
    ],
    'Punjab': [
      { id: 'p1', title: 'Elevated', artist: 'Shubh', cover: 'https://picsum.photos/seed/elevated/100/100' },
      { id: 'p2', title: 'Excuses', artist: 'AP Dhillon', cover: 'https://picsum.photos/seed/excuses/100/100' },
      { id: 'p3', title: 'GOAT', artist: 'Diljit Dosanjh', cover: 'https://picsum.photos/seed/goat/100/100' },
    ],
    'Maharashtra': [
      { id: 'm1', title: 'Zingaat', artist: 'Ajay-Atul', cover: 'https://picsum.photos/seed/zingaat/100/100' },
      { id: 'm2', title: 'Apsara Aali', artist: 'Bela Shende', cover: 'https://picsum.photos/seed/apsara/100/100' },
    ],
    'Tamil Nadu': [
      { id: 't1', title: 'Arabic Kuthu', artist: 'Anirudh Ravichander', cover: 'https://picsum.photos/seed/arabic/100/100' },
      { id: 't2', title: 'Enjoy Enjaami', artist: 'Dhee ft. Arivu', cover: 'https://picsum.photos/seed/enjoy/100/100' },
    ],
    'West Bengal': [
      { id: 'w1', title: 'Bhalobashar Morshum', artist: 'Arijit Singh', cover: 'https://picsum.photos/seed/bhalobasha/100/100' },
      { id: 'w2', title: 'Tumi Jake Bhalobasho', artist: 'Iman Chakraborty', cover: 'https://picsum.photos/seed/tumi/100/100' },
    ]
  };

  const indianSongs = regionalSongs[selectedRegion] || regionalSongs['India (All)'];

  useEffect(() => {
    if (!isOffline) {
      fetchTrending();
    }
  }, [isOffline]);

  const fetchTrending = async () => {
    try {
      const q = query(collection(db, 'posts'), orderBy('likes', 'desc'), limit(10));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Post[];
      setTrending(data);
    } catch (err) {
      console.error("Failed to fetch trending", err);
      handleFirestoreError(err, OperationType.LIST, 'posts');
    }
  };

  const handleSearch = async (queryStr: string) => {
    if (!queryStr.trim() || isOffline) {
      setResults({ users: [], posts: [] });
      return;
    }

    setSearching(true);
    try {
      const q = query(
        collection(db, 'users'), 
        where('username', '>=', queryStr.toLowerCase()), 
        where('username', '<=', queryStr.toLowerCase() + '\uf8ff'),
        limit(10)
      );
      const snapshot = await getDocs(q);
      const matchedUsers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Search by category
      const postQ = query(
        collection(db, 'posts'),
        where('category', '==', queryStr.toLowerCase()),
        limit(10)
      );
      const postSnapshot = await getDocs(postQ);
      let matchedPosts = postSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // If no category match, try tags
      if (matchedPosts.length === 0) {
        const tagQ = query(
          collection(db, 'posts'),
          where('tags', 'array-contains', queryStr.toLowerCase().replace('#', '')),
          limit(10)
        );
        const tagSnapshot = await getDocs(tagQ);
        matchedPosts = tagSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      }

      setResults({ users: matchedUsers, posts: matchedPosts });
    } catch (err) {
      console.error("Search failed", err);
      handleFirestoreError(err, OperationType.LIST, 'search');
    } finally {
      setSearching(false);
    }
  };

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  return (
    <div onScroll={onScroll} className="h-full w-full p-6 pt-24 overflow-y-auto no-scrollbar bg-white">
      <form onSubmit={onSearchSubmit} className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
        <input 
          type="text" 
          placeholder={isOffline ? "Search unavailable offline" : "Search users, tags, content..."}
          disabled={isOffline}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            // Optional: Debounced search could be added here
          }}
          className="w-full bg-black/5 border border-black/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-primary transition-colors text-black placeholder:text-black/20"
        />
        {searching && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </form>

      {searchQuery && !searching ? (
        <div className="space-y-8">
          {results.users.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-4">Users</h3>
              <div className="space-y-4">
                {results.users.map(user => (
                  <div key={`search-user-${user.id}`} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => onUserClick(user.username)}
                        className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-brand-primary overflow-hidden"
                      >
                        {user.username === userProfile.username ? (
                          userProfile.avatarUrl ? (
                            <img src={userProfile.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            userProfile.avatar
                          )
                        ) : (
                          <img 
                            src={`https://picsum.photos/seed/${user.username}/100/100`} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </button>
                      <div>
                        <button onClick={() => onUserClick(user.username)} className="font-bold hover:text-brand-primary transition-colors text-black">@{user.username}</button>
                        <div className="text-xs text-black/40">{user.name} • {user.followers}</div>
                      </div>
                    </div>
                    <button className="px-4 py-1.5 bg-brand-primary rounded-full text-xs font-bold text-white">Follow</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {results.posts.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-4">Content</h3>
              <div className="grid grid-cols-2 gap-2">
                {results.posts.map(post => (
                  <div 
                    key={`search-post-${post.id}`} 
                    onClick={() => onPostClick(post)}
                    className="aspect-[3/4] bg-black/5 rounded-xl overflow-hidden relative group cursor-pointer"
                  >
                    <img 
                      src={post.type === 'video' ? `https://picsum.photos/seed/${post.id}/300/400` : post.url} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                      <div className="flex items-center gap-1 text-xs font-bold text-white">
                        <Heart className="w-3 h-3 fill-current" />
                        {post.likes}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {results.users.length === 0 && results.posts.length === 0 && (
            <div className="text-center py-12 text-black/40">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-10">
          {/* Trending Music Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex flex-col">
                <h3 className="font-display text-xl font-bold text-black">Trending in {selectedRegion} 🇮🇳</h3>
                <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar max-w-[250px]">
                  {regions.map(region => (
                    <button 
                      key={region}
                      onClick={() => setSelectedRegion(region)}
                      className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition-all",
                        selectedRegion === region ? "bg-brand-primary text-white" : "bg-black/5 text-black/40 hover:bg-black/10"
                      )}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
              <button className="text-xs font-bold text-brand-primary">See All</button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {indianSongs.map(song => (
                <div key={`trending-song-${song.id}`} className="min-w-[120px] flex flex-col gap-2">
                  <div className="relative aspect-square rounded-2xl overflow-hidden group">
                    <img src={song.cover} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Music2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-black truncate">{song.title}</div>
                    <div className="text-[10px] text-black/40 truncate">{song.artist}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-bold text-black">Trending Now</h3>
              <button className="text-xs font-bold text-brand-primary">See All</button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {trending.map(post => (
                <div 
                  key={`trending-${post.id}`} 
                  onClick={() => onPostClick(post)}
                  className="min-w-[160px] aspect-[3/4] bg-black/5 rounded-2xl overflow-hidden relative cursor-pointer group"
                >
                  <img 
                    src={post.type === 'video' ? `https://picsum.photos/seed/${post.id}/300/400` : post.url} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="text-[10px] font-bold truncate text-white">#{post.tags?.[0] || 'trending'}</div>
                    <div className="text-[8px] opacity-60 text-white">{post.likes} views</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-display text-xl font-bold mb-6 text-black">Explore Categories</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Dance', icon: '💃', color: 'bg-pink-500' },
                { name: 'Art', icon: '🎨', color: 'bg-purple-500' },
                { name: 'Tech', icon: '💻', color: 'bg-blue-500' },
                { name: 'Nature', icon: '🌿', color: 'bg-green-500' },
                { name: 'Food', icon: '🍕', color: 'bg-orange-500' },
                { name: 'Music', icon: '🎵', color: 'bg-yellow-500' },
              ].map(cat => (
                <div 
                  key={cat.name} 
                  onClick={() => {
                    setSearchQuery(cat.name);
                    handleSearch(cat.name);
                  }}
                  className={cn("p-6 rounded-3xl flex flex-col justify-between aspect-square relative overflow-hidden group cursor-pointer", cat.color)}
                >
                  <div className="text-4xl z-10">{cat.icon}</div>
                  <div className="font-display text-xl font-bold z-10 text-white">{cat.name}</div>
                  <div className="absolute -right-4 -bottom-4 text-8xl opacity-10 group-hover:scale-110 transition-transform">{cat.icon}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

const PulsePost = ({ post, isOffline, onUserClick, onShowLikes, onSave, isSaved, onQuickShare, userProfile }: { post: Post; isOffline: boolean; onUserClick: (username: string) => void; onShowLikes: (postId: string) => void; onSave: (post: Post) => void; isSaved: boolean; onQuickShare: (p: Post) => void; userProfile: any; key?: string | number }) => {

  const [liked, setLiked] = useState(false);
  const [showLikeHeart, setShowLikeHeart] = useState(false);
  const [viewed, setViewed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPosting, setIsPosting] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTap = useRef<number>(0);
  const longPressTimer = useRef<any>(null);

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      if (!liked) handleLike();
      setShowLikeHeart(true);
      setTimeout(() => setShowLikeHeart(false), 1000);
    } else {
      // Single tap - toggle play/pause or mute
      if (videoRef.current) {
        if (videoRef.current.paused) {
          videoRef.current.play();
        } else {
          videoRef.current.pause();
        }
      }
    }
    lastTap.current = now;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      async (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          if (videoRef.current) {
            videoRef.current.play().catch(err => console.error("Video play failed", err));
          }
          if (!viewed && post.id) {
            setViewed(true);
            try {
              await updateDoc(doc(db, 'posts', post.id), {
                viewsCount: increment(1)
              });
            } catch (err) {
              console.error("Failed to increment views", err);
            }
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.6 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [post.id, viewed]);

  const handleLike = async () => {
    const newLiked = !liked;
    setLiked(newLiked);
    
    if (isOffline) {
      await addToOfflineQueue({
        type: 'like',
        payload: { postId: post.id, liked: newLiked }
      });
    } else {
      try {
        await updateDoc(doc(db, 'posts', post.id), {
          likes: increment(newLiked ? 1 : -1)
        });

        if (newLiked && post.authorUid !== userProfile.uid) {
          // Create notification
          await addDoc(collection(db, 'notifications'), {
            recipientUid: post.authorUid,
            senderUid: userProfile.uid,
            senderUsername: userProfile.username,
            type: 'like',
            targetId: post.id,
            targetType: 'post',
            createdAt: serverTimestamp()
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `posts/${post.id}`);
      }
    }
  };

  const handleRepost = async () => {
    if (isPosting) return;
    setIsPosting(true);
    try {
      const repostData = {
        ...post,
        id: undefined, // Let Firestore generate a new ID
        author: userProfile.username,
        authorUid: userProfile.uid,
        authorAvatar: userProfile.avatarUrl || userProfile.avatar,
        repostOf: post.id,
        likes: 0,
        comments: 0,
        viewsCount: 0,
        createdAt: serverTimestamp()
      };
      await addDoc(collection(db, 'posts'), repostData);
      // alert("Reposted successfully!");
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'posts');
    } finally {
      setIsPosting(false);
    }
  };

  const handleShareStart = () => {
    longPressTimer.current = setTimeout(() => {
      onQuickShare(post);
    }, 500);
  };

  const handleShareEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  };

  return (
    <div 
      ref={containerRef} 
      onClick={handleDoubleTap}
      className="relative h-full w-full snap-start bg-black flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence>
        {showLikeHeart && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            className="absolute z-30 pointer-events-none"
          >
            <Heart className="w-24 h-24 text-white fill-current drop-shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {isOffline && (
        <div className="absolute top-24 left-4 z-20 bg-brand-accent/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 text-white">
          <Zap className="w-3 h-3" />
          CACHED IN VAULT
        </div>
      )}
      
      {post.type === 'video' ? (
        <video 
          ref={videoRef}
          src={post.url} 
          className="h-full w-full object-cover"
          loop
          autoPlay
          muted={isMuted}
          playsInline
        />
      ) : (
        <img 
          src={post.url} 
          alt={post.caption} 
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      )}

      {/* Overlay UI */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40 pointer-events-none" />

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-10">
        <div className="flex flex-col items-center gap-1">
          <motion.button 
            whileTap={{ scale: 1.5 }}
            onClick={(e) => {
              e.stopPropagation();
              handleLike();
            }}
            className={cn("p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm", liked && "text-brand-primary")}
          >
            <Heart className={cn("w-7 h-7", liked && "fill-current")} />
          </motion.button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onShowLikes(post.id);
            }}
            className="text-xs font-medium text-white drop-shadow-md hover:text-brand-primary transition-colors"
          >
            {post.likes + (liked ? 1 : 0)}
          </button>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm">
            <MessageCircle className="w-7 h-7" />
          </button>
          <span className="text-xs font-medium text-white drop-shadow-md">{post.comments}</span>
        </div>

        {post.type === 'video' && (
          <div className="flex flex-col items-center gap-1">
            <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm">
              <Eye className="w-7 h-7" />
            </div>
            <span className="text-xs font-medium text-white drop-shadow-md">{post.viewsCount || 0}</span>
          </div>
        )}

        <div className="flex flex-col items-center gap-1">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleRepost();
            }}
            disabled={isPosting}
            className={cn("p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm active:scale-90 transition-transform", isPosting && "opacity-50")}
          >
            <RefreshCw className={cn("w-7 h-7", isPosting && "animate-spin")} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button 
            onMouseDown={handleShareStart}
            onMouseUp={handleShareEnd}
            onMouseLeave={handleShareEnd}
            onTouchStart={handleShareStart}
            onTouchEnd={handleShareEnd}
            className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm active:scale-90 transition-transform"
          >
            <Share2 className="w-7 h-7" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
            className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm active:scale-90 transition-transform"
          >
            {isMuted ? <VolumeX className="w-7 h-7" /> : <Volume2 className="w-7 h-7" />}
          </button>
        </div>

        <div className="flex flex-col items-center gap-1">
          <motion.button 
            whileTap={{ scale: 1.5 }}
            onClick={(e) => {
              e.stopPropagation();
              onSave(post);
            }}
            className={cn("p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm", isSaved && "text-brand-primary")}
          >
            <Bookmark className={cn("w-7 h-7", isSaved && "fill-current")} />
          </motion.button>
        </div>

        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 rounded-full border-4 border-white/20 p-1 bg-white"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center">
            <Music2 className="w-5 h-5 text-white" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Info */}
      <div className="absolute left-4 bottom-24 right-20 z-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex -space-x-3">
            <button 
              onClick={() => onUserClick(post.author)}
              className="w-10 h-10 rounded-full bg-brand-accent border-2 border-white flex items-center justify-center font-bold overflow-hidden shadow-md text-white z-10"
            >
              {post.author === userProfile.username ? (
                userProfile.avatarUrl ? (
                  <img src={userProfile.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  userProfile.avatar
                )
              ) : (
                <img 
                  src={`https://picsum.photos/seed/${post.author}/100/100`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
            </button>
            {post.collaborators?.map((collabUid, idx) => (
              <div 
                key={collabUid}
                className="w-10 h-10 rounded-full bg-brand-secondary border-2 border-white flex items-center justify-center font-bold overflow-hidden shadow-md text-white"
                style={{ zIndex: 5 - idx }}
              >
                <img 
                  src={`https://picsum.photos/seed/${collabUid}/100/100`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <button onClick={() => onUserClick(post.author)} className="font-bold text-lg text-white drop-shadow-md hover:text-brand-primary transition-colors">@{post.author}</button>
              {post.collaborators && post.collaborators.length > 0 && (
                <span className="text-[10px] font-bold text-white/80">& {post.collaborators.length} others</span>
              )}
              <button className="px-3 py-1 bg-brand-primary rounded-full text-xs font-bold text-white shadow-md">Follow</button>
            </div>
            {post.repostOf && (
              <div className="flex items-center gap-1 text-[10px] text-white/80 font-medium">
                <RefreshCw className="w-2 h-2" />
                Reposted
              </div>
            )}
          </div>
        </div>
        <p className="text-sm line-clamp-2 mb-2 text-white drop-shadow-md">{post.caption}</p>
        <div className="flex items-center gap-2 text-xs text-white/90 drop-shadow-md">
          <Music2 className="w-3 h-3" />
          <span>Original Audio - {post.author}</span>
        </div>
      </div>
    </div>
  );
};

const OfflineBanner = ({ onSync, isSyncing }: { onSync: () => void, isSyncing: boolean }) => (
  <motion.div 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    className="absolute top-0 left-0 right-0 z-50 bg-brand-accent p-3 flex items-center justify-between shadow-lg"
  >
    <div className="flex items-center gap-2">
      <WifiOff className="w-5 h-5" />
      <span className="text-sm font-bold">Offline Mode: Viewing Vault</span>
    </div>
    <button 
      onClick={onSync}
      disabled={isSyncing}
      className="bg-white text-brand-accent px-4 py-1 rounded-full text-xs font-bold flex items-center gap-2"
    >
      {isSyncing ? <Zap className="w-3 h-3 animate-pulse" /> : <Zap className="w-3 h-3" />}
      {isSyncing ? "Syncing..." : "Sync Now"}
    </button>
  </motion.div>
);

const QuickShareOverlay = ({ post, onClose, onShare }: { post: Post; onClose: () => void; onShare: (user: string) => void }) => {
  const topFriends = [
    { name: 'neon_dancer', avatar: 'https://picsum.photos/seed/neon/100/100' },
    { name: 'abstract_art', avatar: 'https://picsum.photos/seed/art/100/100' },
    { name: 'sky_high', avatar: 'https://picsum.photos/seed/sky/100/100' },
    { name: 'urban_explorer', avatar: 'https://picsum.photos/seed/urban/100/100' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.5, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-primary">
            <Share2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold">Quick Share</h3>
          <p className="text-sm text-black/40">Send this to your top friends</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {topFriends.map(friend => (
            <button 
              key={friend.name}
              onClick={() => onShare(friend.name)}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-black/5 transition-colors group"
            >
              <div className="w-16 h-16 rounded-full border-2 border-transparent group-hover:border-brand-primary transition-all overflow-hidden p-1">
                <img src={friend.avatar} className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="text-xs font-bold">@{friend.name}</span>
            </button>
          ))}
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-8 py-4 text-sm font-bold text-black/40 hover:text-black transition-colors"
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  );
};

const PostDetailModal = ({ post, onClose, isOffline, onUserClick, onShowLikes, onSave, isSaved, onQuickShare, userProfile }: { post: Post, onClose: () => void, isOffline: boolean, onUserClick: (u: string) => void, onShowLikes: (id: string) => void; onSave: (p: Post) => void; isSaved: boolean; onQuickShare: (p: Post) => void; userProfile: any; key?: string | number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-[150] bg-white flex flex-col"
    >
      <div className="absolute top-12 left-6 z-[160]">
        <button onClick={onClose} className="p-2 rounded-full bg-black/40 backdrop-blur-md border border-black/10 text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>
      <div className="flex-1">
        <PulsePost post={post} isOffline={isOffline} onUserClick={onUserClick} onShowLikes={onShowLikes} onSave={onSave} isSaved={isSaved} onQuickShare={onQuickShare} userProfile={userProfile} />
      </div>
    </motion.div>
  );
};

const Navigation = ({ activeTab, setActiveTab, userProfile }: { activeTab: string, setActiveTab: (tab: string) => void, userProfile: any }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'reels', icon: Zap, label: 'Reels' },
    { id: 'create', icon: PlusSquare, label: 'Create' },
    { id: 'search', icon: Search, label: 'Discover' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-black/10 px-6 py-3 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            activeTab === tab.id ? "text-brand-primary" : "text-black/40"
          )}
        >
          {tab.id === 'profile' ? (
            <div className={cn(
              "w-6 h-6 rounded-full overflow-hidden border-2",
              activeTab === 'profile' ? "border-brand-primary" : "border-transparent"
            )}>
              {userProfile.avatarUrl ? (
                <img src={userProfile.avatarUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full bg-black/5 flex items-center justify-center text-[8px] font-bold">
                  {userProfile.avatar}
                </div>
              )}
            </div>
          ) : (
            <tab.icon className={cn("w-6 h-6", activeTab === tab.id && "fill-current")} />
          )}
          <span className="text-[10px] font-medium">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

const EditProfileModal = ({ profile, onSave, onClose }: { profile: any; onSave: (p: any) => void; onClose: () => void; key?: string | number }) => {
  const [formData, setFormData] = useState({ ...profile });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatarUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-white flex flex-col p-6"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={onClose} className="p-2 rounded-full bg-black/5 border border-black/10">
          <ArrowLeft className="w-6 h-6 text-black" />
        </button>
        <h2 className="text-xl font-bold text-black">Edit Profile</h2>
        <button 
          onClick={() => onSave(formData)}
          className="px-6 py-2 bg-brand-primary rounded-full font-bold text-sm text-white"
        >
          Save
        </button>
      </div>

      <div className="flex flex-col items-center mb-8">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent p-1">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-3xl font-bold overflow-hidden text-black">
              {formData.avatarUrl ? (
                <img src={formData.avatarUrl} className="w-full h-full object-cover" />
              ) : (
                formData.avatar
              )}
            </div>
          </div>
          <label className="absolute bottom-0 right-0 w-8 h-8 bg-brand-primary rounded-full border-2 border-white flex items-center justify-center shadow-lg cursor-pointer active:scale-90 transition-transform">
            <PlusSquare className="w-4 h-4 text-white" />
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>
        </div>
        <div className="flex gap-4 mt-4">
          <label className="text-xs text-brand-primary font-bold cursor-pointer">
            Change Photo
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>
          {formData.avatarUrl && (
            <button 
              onClick={() => setFormData({ ...formData, avatarUrl: '' })}
              className="text-xs text-red-500 font-bold"
            >
              Remove Photo
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-2 block">Name</label>
          <input 
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-black/5 border border-black/10 rounded-xl p-4 text-sm focus:outline-none focus:border-brand-primary text-black"
          />
        </div>
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-2 block">Username</label>
          <input 
            type="text" 
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="w-full bg-black/5 border border-black/10 rounded-xl p-4 text-sm focus:outline-none focus:border-brand-primary text-black"
          />
        </div>
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-2 block">Bio</label>
          <textarea 
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            rows={3}
            className="w-full bg-black/5 border border-black/10 rounded-xl p-4 text-sm focus:outline-none focus:border-brand-primary resize-none text-black"
          />
        </div>
      </div>
    </motion.div>
  );
};

const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] bg-brand-primary text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 whitespace-nowrap"
    >
      <Zap className="w-4 h-4" />
      {message}
    </motion.div>
  );
};

const SubSettingsModal = ({ category, onClose, showToast, savedPosts, teenMode, setTeenMode }: { category: string; onClose: () => void; showToast: (m: string) => void; savedPosts: Post[]; teenMode: boolean; setTeenMode: (v: boolean) => void; key?: string | number }) => {
  const [selectedSafetyOption, setSelectedSafetyOption] = useState<number | null>(null);
  const [savedView, setSavedView] = useState<'menu' | 'grid' | 'create'>('menu');
  const [creatorStep, setCreatorStep] = useState<'menu' | 'capture' | 'edit' | 'preview'>('menu');
  const [creatorFormat, setCreatorFormat] = useState<'Post' | 'Reel' | 'Story'>('Reel');
  const [collections, setCollections] = useState(['Inspiration', 'Food', 'Workout']);
  const [aiTagging, setAiTagging] = useState(false);
  const [offlineDownload, setOfflineDownload] = useState(false);
  const [collaborativeMode, setCollaborativeMode] = useState(false);
  const [settings, setSettings] = useState<any>({
    notifications: { push: true, email: false, sms: true },
    privacy: { private: false, activityStatus: true, storyHide: 0, blocked: 0, closeFriends: 0 },
    whatYouSee: { hideLikes: false, sensitiveContent: 'standard', snoozeSuggested: false },
    interactions: { 
      messages: 'everyone', 
      tags: 'everyone', 
      mentions: 'everyone', 
      comments: 'everyone',
      remixes: true 
    },
    security: { twoFactor: false },
    sharing: { facebook: false, twitter: true }
  });

  const toggleSetting = (key: string, subKey: string) => {
    setSettings((prev: any) => ({
      ...prev,
      [key]: { ...prev[key], [subKey]: !prev[key][subKey] }
    }));
    showToast('Setting updated');
  };

  const renderContent = () => {
    switch (category) {
      case 'Archive':
        return (
          <div className="space-y-6 pb-24">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-bold text-lg">Archive</h3>
              <div className="flex gap-2">
                <button className="text-xs font-bold text-brand-primary">Stories</button>
                <ChevronDown className="w-4 h-4 text-brand-primary" />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <div key={i} className="aspect-[9/16] bg-white/5 rounded-sm overflow-hidden relative group">
                  <img 
                    src={`https://picsum.photos/seed/archive${i}/400/700`} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-black/40 backdrop-blur-md rounded text-[8px] font-bold">
                    {i} APR 2026
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
              <Archive className="w-12 h-12 mx-auto mb-4 text-white/20" />
              <p className="text-sm text-white/60">Only you can see your archived stories and posts.</p>
            </div>
          </div>
        );
      case 'Your activity':
        const activitySections = [
          {
            title: 'Interactions',
            desc: 'Review and delete likes, comments and other interactions.',
            icon: Heart,
            color: 'text-red-400',
            items: [
              { label: 'Likes', icon: Heart },
              { label: 'Comments', icon: MessageCircle },
              { label: 'Tags', icon: AtSign },
              { label: 'Sticker responses', icon: Sparkles },
            ]
          },
          {
            title: 'Removed and archived content',
            desc: 'Manage content you\'ve archived or deleted.',
            icon: Archive,
            color: 'text-blue-400',
            items: [
              { label: 'Archive', icon: Archive },
              { label: 'Recently deleted', icon: Trash2 },
            ]
          },
          {
            title: 'How you use Vibeo',
            desc: 'Review your history and manage your data.',
            icon: History,
            color: 'text-purple-400',
            items: [
              { label: 'Recent searches', icon: Search },
              { label: 'Link history', icon: Link },
              { label: 'Account history', icon: User },
            ]
          },
          {
            title: 'Information you shared with Vibeo',
            desc: 'Manage and download your information.',
            icon: Info,
            color: 'text-indigo-400',
            items: [
              { label: 'Download your information', icon: Download },
              { label: 'Transfer your information', icon: Share2 },
            ]
          }
        ];

        return (
          <div className="space-y-6 pb-24">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="font-bold text-lg mb-2">Your activity</h3>
              <p className="text-sm text-white/40">One place to manage your activity on Vibeo.</p>
            </div>

            <div className="space-y-6">
              {activitySections.map((sec, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="px-4 flex items-center gap-3">
                    <div className={cn("p-2 rounded-lg bg-white/5", sec.color)}>
                      <sec.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{sec.title}</h4>
                      <p className="text-[10px] text-white/40">{sec.desc}</p>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/5">
                    {sec.items.map((item, i) => (
                      <button 
                        key={i} 
                        onClick={() => showToast(`${item.label} coming soon`)}
                        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="w-4 h-4 text-white/60" />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/20" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Time spent':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-4">Daily Average</div>
              <div className="text-5xl font-black mb-2">45<span className="text-xl text-white/40 ml-1">m</span></div>
              <p className="text-xs text-white/40 italic">The average time you spent per day using Vibeo this week.</p>
              
              <div className="mt-8 flex items-end justify-center gap-2 h-32">
                {[30, 45, 60, 20, 45, 90, 45].map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${(h / 90) * 100}%` }}
                      className={cn("w-6 rounded-t-md", i === 6 ? "bg-brand-primary" : "bg-white/10")}
                    />
                    <span className="text-[8px] font-bold text-white/20">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-4">Manage your time</h4>
              <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/5">
                <button className="w-full p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Set Daily Time Limit</div>
                      <div className="text-[10px] text-white/40">Get a reminder when you've used Vibeo for a set time.</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">Off</span>
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  </div>
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Set Break Reminders</div>
                      <div className="text-[10px] text-white/40">Remind yourself to take a break after using Vibeo.</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">Every 20 mins</span>
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        );
      case 'Creative Studio':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-6 bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 rounded-3xl border border-white/10 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Creative Studio Engine</h3>
                  <p className="text-xs text-white/60">The interface where users create Reels, Posts, and Stories.</p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Experience the transition from Capture to Refine with our multimodal creator suite.
              </p>
            </div>

            {creatorStep === 'menu' && (
              <div className="grid gap-3">
                <button
                  onClick={() => setCreatorStep('capture')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                      <Camera className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[1] Open Camera (Capture)</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Choose format & aspect ratio</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <button
                  onClick={() => {
                    setCreatorStep('edit');
                    showToast('Searching trending tracks...');
                  }}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-green-500/10 text-green-400">
                      <Music2 className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[2] Add Music</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Sync trending tracks to video</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <button
                  onClick={() => {
                    setCreatorStep('edit');
                    showToast('Generating AI captions...');
                  }}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                      <Languages className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[3] Add AI Captions</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Auto-generate timed text</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <button
                  onClick={() => setCreatorStep('preview')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400">
                      <Share className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[4] Final Preview & Tags</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Location, tags, and caption</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <div className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-4">2026 Creator Specs</h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Wand2 className="w-4 h-4 text-white/40 mt-1" />
                      <div>
                        <div className="text-sm font-bold">Magic Edit (AI)</div>
                        <p className="text-xs text-white/40">Background Remover & AI Voiceover integration.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Ghost className="w-4 h-4 text-white/40 mt-1" />
                      <div>
                        <div className="text-sm font-bold">Ghost Overlay</div>
                        <p className="text-xs text-white/40">Alignment tool for perfect transition videos.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <PlusSquare className="w-4 h-4 text-white/40 mt-1" />
                      <div>
                        <div className="text-sm font-bold">Drafts Folder</div>
                        <p className="text-xs text-white/40">Local & Cloud sync for unfinished projects.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {creatorStep === 'capture' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">Capture Mode</h4>
                  <button onClick={() => setCreatorStep('menu')} className="text-xs text-brand-primary font-bold">Cancel</button>
                </div>
                
                <div className="aspect-[9/16] bg-black rounded-3xl relative overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/camera/1080/1920" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start">
                      <button className="p-2 bg-black/40 backdrop-blur-md rounded-full"><ChevronDown className="w-5 h-5" /></button>
                      <div className="flex flex-col gap-4">
                        <button className="p-2 bg-black/40 backdrop-blur-md rounded-full"><Sparkles className="w-5 h-5" /></button>
                        <button className="p-2 bg-black/40 backdrop-blur-md rounded-full"><Music2 className="w-5 h-5" /></button>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex justify-center gap-6">
                        {['Post', 'Reel', 'Story'].map((f) => (
                          <button 
                            key={f}
                            onClick={() => setCreatorFormat(f as any)}
                            className={cn(
                              "text-sm font-bold transition-all",
                              creatorFormat === f ? "text-white scale-110" : "text-white/40"
                            )}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-center items-center gap-8">
                        <div className="w-10 h-10 rounded-lg border-2 border-white/40 overflow-hidden">
                          <img src="https://picsum.photos/seed/gallery/100/100" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <button 
                          onClick={() => {
                            showToast('Captured!');
                            setCreatorStep('edit');
                          }}
                          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center"
                        >
                          <div className="w-16 h-16 rounded-full bg-white" />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                          <ArrowLeft className="w-5 h-5 rotate-180" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {creatorStep === 'edit' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">Edit Suite</h4>
                  <button onClick={() => setCreatorStep('preview')} className="px-4 py-1.5 bg-brand-primary rounded-full text-xs font-bold">Next</button>
                </div>

                <div className="aspect-[9/16] bg-black rounded-3xl relative overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/camera/1080/1920" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl border border-white/20 font-bold"
                    >
                      ✨ AI Captions Generating...
                    </motion.div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
                      {[
                        { icon: Music2, label: 'Audio' },
                        { icon: Type, label: 'Text' },
                        { icon: Sparkles, label: 'Effects' },
                        { icon: Scissors, label: 'Trim' },
                        { icon: Wand2, label: 'Magic' },
                        { icon: Mic, label: 'Voice' }
                      ].map((tool, i) => (
                        <button key={i} className="flex-shrink-0 flex flex-col items-center gap-1 min-w-[60px]">
                          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                            <tool.icon className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-medium">{tool.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {creatorStep === 'preview' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">Final Preview</h4>
                  <button onClick={() => {
                    showToast('Post Shared!');
                    setCreatorStep('menu');
                  }} className="px-6 py-2 bg-brand-primary rounded-full text-sm font-bold shadow-lg shadow-brand-primary/20">Share</button>
                </div>

                <div className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-20 aspect-[9/16] bg-black rounded-lg overflow-hidden flex-shrink-0">
                    <img src="https://picsum.photos/seed/camera/1080/1920" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <textarea 
                    placeholder="Write a caption..." 
                    className="flex-1 bg-transparent border-none outline-none text-sm resize-none h-20 placeholder:text-white/20"
                  />
                </div>

                <div className="space-y-2">
                  {[
                    { icon: MapPin, label: 'Add Location' },
                    { icon: Users, label: 'Tag People' },
                    { icon: Music2, label: 'Add Music' },
                    { icon: Share, label: 'Share to Facebook', toggle: true }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-white/60" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {item.toggle ? (
                        <div className="w-10 h-5 rounded-full bg-white/10 relative">
                          <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full" />
                        </div>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-white/20" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 'Saved Content':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-6 bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 rounded-3xl border border-white/10 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center">
                  <Bookmark className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Content Storage Engine</h3>
                  <p className="text-xs text-white/60">Managing your private library of saved Reels and Posts.</p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Select an option to test the Saved flow. All saved items are private and only visible to you.
              </p>
            </div>

            {savedView === 'menu' && (
              <div className="grid gap-3">
                <button
                  onClick={() => setSavedView('grid')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                      <Grid className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[1] View All Saved</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Grid of all saved items</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <button
                  onClick={() => setSavedView('create')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-green-500/10 text-green-400">
                      <FolderPlus className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[2] Create New Collection</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Organize into folders</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <button
                  onClick={() => showToast('Select an item to move')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                      <Folder className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[3] Move Item to Collection</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Organize existing content</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <button
                  onClick={() => showToast('Unsave mode active')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
                      <Trash2 className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold">[4] Unsave / Remove</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Remove from database</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </button>

                <div className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-4">2026 Standard Features</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-3">
                        <Users className="w-4 h-4 text-white/40 mt-1" />
                        <div>
                          <div className="text-sm font-bold">Collaborative Collections</div>
                          <p className="text-[10px] text-white/40">Save posts to shared folders with friends.</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setCollaborativeMode(!collaborativeMode);
                          showToast(collaborativeMode ? 'Collaborative mode disabled' : 'Collaborative mode enabled');
                        }}
                        className={cn("w-10 h-5 rounded-full transition-colors relative", collaborativeMode ? "bg-brand-primary" : "bg-white/20")}
                      >
                        <div className={cn("absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all", collaborativeMode ? "left-5.5" : "left-0.5")} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-4 h-4 text-white/40 mt-1" />
                        <div>
                          <div className="text-sm font-bold">AI Tagging</div>
                          <p className="text-[10px] text-white/40">Auto-categorization as "Recipe", "Travel", or "Workout".</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setAiTagging(!aiTagging);
                          showToast(aiTagging ? 'AI Tagging disabled' : 'AI Tagging enabled');
                        }}
                        className={cn("w-10 h-5 rounded-full transition-colors relative", aiTagging ? "bg-brand-primary" : "bg-white/20")}
                      >
                        <div className={cn("absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all", aiTagging ? "left-5.5" : "left-0.5")} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-3">
                        <Download className="w-4 h-4 text-white/40 mt-1" />
                        <div>
                          <div className="text-sm font-bold">Download for Offline</div>
                          <p className="text-[10px] text-white/40">Cache saved Reels for viewing without data.</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setOfflineDownload(!offlineDownload);
                          showToast(offlineDownload ? 'Offline download disabled' : 'Offline download enabled');
                        }}
                        className={cn("w-10 h-5 rounded-full transition-colors relative", offlineDownload ? "bg-brand-primary" : "bg-white/20")}
                      >
                        <div className={cn("absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all", offlineDownload ? "left-5.5" : "left-0.5")} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {savedView === 'grid' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">All Saved Items</h4>
                  <button onClick={() => setSavedView('menu')} className="text-xs text-brand-primary font-bold">Back to Menu</button>
                </div>
                {savedPosts.length > 0 ? (
                  <div className="grid grid-cols-3 gap-1">
                    {savedPosts.map((post) => (
                      <div key={post.id} className="aspect-[3/4] bg-white/5 rounded-sm overflow-hidden relative group">
                        <img 
                          src={post.url} 
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-white/40">
                    <Bookmark className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No saved items yet.</p>
                  </div>
                )}
              </div>
            )}

            {savedView === 'create' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">New Collection</h4>
                  <button onClick={() => setSavedView('menu')} className="text-xs text-brand-primary font-bold">Cancel</button>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-2">Collection Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Summer 2026" 
                      className="w-full bg-transparent border-none outline-none text-sm font-medium placeholder:text-white/20"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const name = (e.target as HTMLInputElement).value;
                          if (name) {
                            setCollections(prev => [...prev, name]);
                            showToast(`Collection "${name}" created!`);
                            setSavedView('menu');
                          }
                        }
                      }}
                    />
                  </div>
                  <p className="text-xs text-white/40 px-2 italic">Press Enter to create your new folder.</p>
                </div>
                
                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-2">Your Collections</h5>
                  {collections.map((c, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <Folder className="w-4 h-4 text-brand-primary" />
                      <span className="text-sm font-medium">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 'Teen Safety Engine':
        const safetyOptions = [
          {
            id: 1,
            title: 'Private Account Toggle',
            icon: Lock,
            color: 'text-blue-400',
            logic: 'Restricts content to followers only. Disables "Suggestions to Others" so the profile doesn\'t show up in strangers\' feeds.',
            experience: 'A logic gate where "Public" is disabled unless a parent enters a PIN, ensuring the teen stays safe by default.',
            mockup: '🔒 Account Restricted! Your profile is now private. Only approved followers can see your posts and reels.'
          },
          {
            id: 2,
            title: 'Messaging Restrictions',
            icon: MessageCircle,
            color: 'text-green-400',
            logic: 'Only allows DMs from people the teen follows back. Blocks incoming requests from unknown accounts.',
            experience: 'Incoming messages from unknown accounts are automatically filtered and blocked to prevent unwanted contact.',
            mockup: '💬 Messaging Locked! You\'ll only receive messages from people you follow. Strangers can\'t reach you here.'
          },
          {
            id: 3,
            title: 'Sensitive Content Control',
            icon: EyeOff,
            color: 'text-orange-400',
            logic: 'Filters the \'Explore\' and \'Reels\' algorithms. Sets content preferences to "Less" by default.',
            experience: 'Automatically adjusts the recommendation engine to minimize exposure to potentially sensitive or inappropriate material.',
            mockup: '🛡️ Content Filtered! We\'ve adjusted your feed to show less sensitive content and more of what you love.'
          },
          {
            id: 4,
            title: 'Hidden Words / Vibe Check',
            icon: Type,
            color: 'text-purple-400',
            logic: 'Scans comments/DMs for bullying and auto-hides them using an AI-driven "Blacklist" of harmful words.',
            experience: 'A real-time database check filters the UI, replacing toxic comments with a "Filtered for Vibes" message.',
            mockup: '✨ Vibe Check Active! Harmful words and bullying comments are now hidden from your view. Keep it positive!'
          },
          {
            id: 5,
            title: 'Sleep Mode (10 PM - 7 AM)',
            icon: Moon,
            color: 'text-indigo-400',
            logic: 'Mutes all notifications and sends auto-replies to incoming DMs during late-night hours.',
            experience: 'An "After Hours" UI state where the app\'s interface dims and shows a "Go to Sleep" overlay to encourage rest.',
            mockup: '🌙 Sleep Mode On! Notifications are muted until 7 AM. We\'ll let your friends know you\'re catching some Zs.'
          },
          {
            id: 6,
            title: 'Parental Supervision Link',
            icon: Users,
            color: 'text-pink-400',
            logic: 'Allows a guardian to view (but not read) activity logs, including time spent and follower lists.',
            experience: 'Connects the account to a guardian\'s device for transparent wellbeing support without invading private messages.',
            mockup: '👨‍👩‍👧‍👦 Supervision Linked! Your guardian can now see your time spent and who you follow. Safety first!'
          }
        ];

        return (
          <div className="space-y-6 pb-24">
            <div className="p-6 bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 rounded-3xl border border-white/10 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Teen Account Simulator</h3>
                  <p className={cn("text-[10px] font-bold uppercase tracking-widest", teenMode ? "text-brand-primary" : "text-white/40")}>
                    Status: {teenMode ? "TEEN PROTECT MODE" : "STANDARD MODE"}
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                {teenMode 
                  ? "Your account is currently protected by the 2026 Safety Engine. Select a feature to see its logic."
                  : "Standard account active. Enable Teen Protection to activate safety guardrails."}
              </p>
              <button 
                onClick={() => {
                  setTeenMode(!teenMode);
                  showToast(teenMode ? 'Teen Mode Disabled' : 'Teen Mode Enabled');
                }}
                className={cn("w-full py-4 rounded-2xl font-bold transition-all shadow-lg", teenMode ? "bg-white text-brand-primary" : "bg-brand-primary text-white shadow-brand-primary/20")}
              >
                {teenMode ? "Disable Teen Protection" : "Enable Teen Protection"}
              </button>
            </div>

            <div className="grid gap-3">
              {safetyOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedSafetyOption(opt.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-2xl border transition-all",
                    selectedSafetyOption === opt.id 
                      ? "bg-white/10 border-brand-primary shadow-lg shadow-brand-primary/10" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2.5 rounded-xl bg-white/5", opt.color)}>
                      <opt.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold">[{opt.id}] {opt.title}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Protection Layer</div>
                    </div>
                  </div>
                  <ChevronRight className={cn("w-4 h-4 text-white/20 transition-transform", selectedSafetyOption === opt.id && "rotate-90 text-brand-primary")} />
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {selectedSafetyOption && (
                <motion.div
                  key={selectedSafetyOption}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6 mt-8 p-6 bg-white/5 rounded-3xl border border-white/10"
                >
                  {safetyOptions.filter(o => o.id === selectedSafetyOption).map(opt => (
                    <div key={opt.id} className="space-y-6">
                      <div className="space-y-4">
                        <h4 className="text-lg font-bold flex items-center gap-2">
                          <opt.icon className={cn("w-5 h-5", opt.color)} />
                          Feature: {opt.title}
                        </h4>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-white/5 rounded-xl">
                            <div className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">Technical Logic</div>
                            <p className="text-sm text-white/70 leading-relaxed">{opt.logic}</p>
                          </div>
                          <div className="p-4 bg-white/5 rounded-xl">
                            <div className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">User Notification</div>
                            <p className="text-sm text-white/70 leading-relaxed">{opt.experience}</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-10">
                          <opt.icon className="w-16 h-16" />
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-3">Mock-up Message</div>
                        <p className="text-sm font-medium leading-relaxed italic text-white">
                          "{opt.mockup}"
                        </p>
                      </div>

                      <button 
                        onClick={() => {
                          showToast(`${opt.title} Status Updated`);
                          setSelectedSafetyOption(null);
                        }}
                        className="w-full py-4 bg-brand-primary rounded-2xl font-bold text-sm shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        Update {opt.title}
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      case 'Account Centre':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-5 bg-white/5 rounded-3xl border border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                  <h3 className="font-bold">Meta Account Centre</h3>
                  <p className="text-[10px] text-white/40 leading-tight">Manage your connected experiences and account settings across Vibeo.</p>
                </div>
              </div>
              
              <div className="space-y-1">
                <button className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors group">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-white/60" />
                    <span className="text-sm font-medium">Profiles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">nitin_rashi</span>
                    <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/60" />
                  </div>
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors group">
                  <div className="flex items-center gap-3">
                    <Info className="w-5 h-5 text-white/60" />
                    <span className="text-sm font-medium">Personal Details</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/60" />
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors group">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-white/60" />
                    <span className="text-sm font-medium">Password and Security</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/60" />
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors group">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-white/60" />
                    <span className="text-sm font-medium">Payments</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/60" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-4">Personal Details</h4>
              <div className="bg-white/5 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-white/60" />
                    <div>
                      <div className="text-sm font-medium">Contact Information</div>
                      <div className="text-[10px] text-white/40">nitin.rashi1986@gmail.com</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Cake className="w-5 h-5 text-white/60" />
                    <div>
                      <div className="text-sm font-medium">Birthday</div>
                      <div className="text-[10px] text-white/40">April 6, 1986</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-white/60" />
                    <div>
                      <div className="text-sm font-medium">Identity Verification</div>
                      <div className="text-[10px] text-white/40">Not verified</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
              </div>
            </div>
          </div>
        );
      case 'Password & Security':
        return (
          <div className="space-y-6 pb-24">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-4">Login & Recovery</h4>
              <div className="bg-white/5 rounded-2xl overflow-hidden">
                <button className="w-full p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Change Password</div>
                      <div className="text-[10px] text-white/40">Last changed 3 months ago</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </button>
                <button className="w-full p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Two-Factor Authentication</div>
                      <div className="text-[10px] text-white/40">Add extra security to your account</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-red-500 font-bold">Off</span>
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  </div>
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Fingerprint className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Saved Login</div>
                      <div className="text-[10px] text-white/40">Manage your saved login information</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-4">Security Checks</h4>
              <div className="bg-white/5 rounded-2xl overflow-hidden">
                <button className="w-full p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Where You're Logged In</div>
                      <div className="text-[10px] text-white/40">Check active sessions on your devices</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-white/60" />
                    <div className="text-left">
                      <div className="text-sm font-medium">Login Alerts</div>
                      <div className="text-[10px] text-white/40">Get notified of unrecognized logins</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </button>
              </div>
            </div>
          </div>
        );
      case 'Notifications':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
              <div>
                <div className="font-bold">Push Notifications</div>
                <div className="text-xs text-white/40">Receive alerts on your device</div>
              </div>
              <button 
                onClick={() => toggleSetting('notifications', 'push')}
                className={cn("w-12 h-6 rounded-full transition-colors relative", settings.notifications.push ? "bg-brand-primary" : "bg-white/20")}
              >
                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", settings.notifications.push ? "left-7" : "left-1")} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
              <div>
                <div className="font-bold">Email Notifications</div>
                <div className="text-xs text-white/40">Receive updates via email</div>
              </div>
              <button 
                onClick={() => toggleSetting('notifications', 'email')}
                className={cn("w-12 h-6 rounded-full transition-colors relative", settings.notifications.email ? "bg-brand-primary" : "bg-white/20")}
              >
                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", settings.notifications.email ? "left-7" : "left-1")} />
              </button>
            </div>
          </div>
        );
      case 'Favorites':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-6 h-6 text-yellow-400" />
                <h3 className="font-bold">Favorites</h3>
              </div>
              <p className="text-sm text-white/60 mb-6">Posts from your favorites will be shown higher in your feed.</p>
              
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input 
                    type="text" 
                    placeholder="Search" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:border-brand-primary"
                  />
                </div>
                
                <div className="text-center py-12 text-white/20">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">No accounts in favorites yet</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Muted accounts':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl">
              <h3 className="font-bold mb-2">Muted accounts</h3>
              <p className="text-xs text-white/40 mb-6">You can mute people anytime from their profiles.</p>
              
              <div className="text-center py-12 text-white/20">
                <BellOff className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p className="text-sm">You haven't muted anyone</p>
              </div>
            </div>
          </div>
        );
      case 'Like counts':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <div className="font-bold">Hide like and share counts</div>
                <div className="text-xs text-white/40">You won't see the total number of likes and shares on posts from other accounts.</div>
              </div>
              <button 
                onClick={() => {
                  setSettings((prev: any) => ({ ...prev, whatYouSee: { ...prev.whatYouSee, hideLikes: !prev.whatYouSee.hideLikes } }));
                  showToast('Like counts setting updated');
                }}
                className={cn("w-12 h-6 rounded-full transition-colors relative", settings.whatYouSee.hideLikes ? "bg-brand-primary" : "bg-white/20")}
              >
                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", settings.whatYouSee.hideLikes ? "left-7" : "left-1")} />
              </button>
            </div>
            <p className="text-xs text-white/40 px-4">You can also hide like counts on your own posts when you create them.</p>
          </div>
        );
      case 'Content preferences':
        return (
          <div className="space-y-6 pb-24">
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Suggested content</h3>
            <div className="bg-white/5 rounded-2xl overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-white/5">
                <div>
                  <div className="text-sm font-medium">Snooze suggested posts</div>
                  <div className="text-[10px] text-white/40">Hide suggested posts in feed for 30 days</div>
                </div>
                <button 
                  onClick={() => {
                    setSettings((prev: any) => ({ ...prev, whatYouSee: { ...prev.whatYouSee, snoozeSuggested: !prev.whatYouSee.snoozeSuggested } }));
                    showToast('Suggested posts snoozed');
                  }}
                  className={cn("w-12 h-6 rounded-full transition-colors relative", settings.whatYouSee.snoozeSuggested ? "bg-brand-primary" : "bg-white/20")}
                >
                  <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", settings.whatYouSee.snoozeSuggested ? "left-7" : "left-1")} />
                </button>
              </div>
              <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <span className="text-sm font-medium">Sensitive content</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/40 capitalize">{settings.whatYouSee.sensitiveContent}</span>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
              </button>
            </div>
          </div>
        );
      case 'Account privacy':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <div className="font-bold">Private Account</div>
                <div className="text-xs text-white/40">Only approved followers can see your posts</div>
              </div>
              <button 
                onClick={() => toggleSetting('privacy', 'private')}
                className={cn("w-12 h-6 rounded-full transition-colors relative", settings.privacy.private ? "bg-brand-primary" : "bg-white/20")}
              >
                <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", settings.privacy.private ? "left-7" : "left-1")} />
              </button>
            </div>
            <p className="text-xs text-white/40 px-4">When your account is private, only people you approve can see your photos and videos on Vibeo. Your existing followers won't be affected.</p>
          </div>
        );
      case 'Close Friends':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-6 h-6 text-yellow-400" />
                <h3 className="font-bold">Close Friends</h3>
              </div>
              <p className="text-sm text-white/60 mb-6">We don't send notifications when you edit your Close Friends list.</p>
              
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input 
                    type="text" 
                    placeholder="Search" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:border-brand-primary"
                  />
                </div>
                
                <div className="text-center py-12 text-white/20">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">No friends added yet</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Blocked':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl">
              <h3 className="font-bold mb-2">Blocked accounts</h3>
              <p className="text-xs text-white/40 mb-6">You can block people anytime from their profiles.</p>
              
              <div className="text-center py-12 text-white/20">
                <Ban className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p className="text-sm">You haven't blocked anyone</p>
              </div>
            </div>
          </div>
        );
      case 'Hide story and live':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl">
              <h3 className="font-bold mb-2">Hide story and live from</h3>
              <p className="text-xs text-white/40 mb-6">Hide your story and live videos from specific people.</p>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <span className="text-sm font-medium">0 people</span>
                <ChevronRight className="w-4 h-4 text-white/20" />
              </div>
            </div>
          </div>
        );
      case 'Messages':
        return (
          <div className="space-y-6 pb-24">
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Message controls</h3>
            <div className="bg-white/5 rounded-2xl overflow-hidden">
              {['Everyone', 'People you follow', 'No one'].map((opt) => (
                <button 
                  key={opt}
                  onClick={() => {
                    setSettings((prev: any) => ({ ...prev, interactions: { ...prev.interactions, messages: opt.toLowerCase() } }));
                    showToast(`Messages set to ${opt}`);
                  }}
                  className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                >
                  <span className="text-sm font-medium">{opt}</span>
                  {settings.interactions.messages === opt.toLowerCase() && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                </button>
              ))}
            </div>
          </div>
        );
      case 'Tags and mentions':
        return (
          <div className="space-y-6 pb-24">
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Who can tag you</h3>
            <div className="bg-white/5 rounded-2xl overflow-hidden">
              {['Everyone', 'People you follow', 'No one'].map((opt) => (
                <button 
                  key={opt}
                  onClick={() => {
                    setSettings((prev: any) => ({ ...prev, interactions: { ...prev.interactions, tags: opt.toLowerCase() } }));
                    showToast(`Tags set to ${opt}`);
                  }}
                  className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                >
                  <span className="text-sm font-medium">{opt}</span>
                  {settings.interactions.tags === opt.toLowerCase() && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                </button>
              ))}
            </div>
          </div>
        );
      case 'Comments':
        return (
          <div className="space-y-6 pb-24">
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Controls</h3>
            <div className="bg-white/5 rounded-2xl overflow-hidden">
              <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5">
                <span className="text-sm font-medium">Allow comments from</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/40">Everyone</span>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
              </button>
              <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <span className="text-sm font-medium">Block comments from</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/40">0 people</span>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
              </button>
            </div>
          </div>
        );
      case 'Restricted accounts':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center">
                  <UserX className="w-6 h-6 text-brand-primary" />
                </div>
                <h3 className="font-bold text-lg">Restricted accounts</h3>
              </div>
              <p className="text-sm text-white/60 leading-relaxed mb-6">
                Protect yourself from unwanted interactions without having to block or unfollow people you know.
              </p>
              <button className="w-full py-3 bg-brand-primary rounded-xl font-bold text-sm">Continue</button>
            </div>
          </div>
        );
      case 'Hidden words':
        return (
          <div className="space-y-6 pb-24">
            <div className="p-4 bg-white/5 rounded-2xl">
              <h3 className="font-bold mb-2">Offensive words and phrases</h3>
              <p className="text-xs text-white/40 mb-6">Hide comments that contain commonly reported offensive words.</p>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl mb-4">
                <span className="text-sm font-medium">Hide comments</span>
                <button className="w-10 h-5 rounded-full bg-brand-primary relative">
                  <div className="absolute top-0.5 left-5.5 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>
              
              <div className="p-4 bg-white/5 rounded-xl">
                <h4 className="text-sm font-bold mb-2">Custom words for messages</h4>
                <p className="text-xs text-white/40 mb-4">You can add words, phrases and emojis that you want to hide.</p>
                <button className="text-brand-primary text-xs font-bold">Manage custom words</button>
              </div>
            </div>
          </div>
        );
      case 'Sharing':
        return (
          <div className="space-y-6 pb-24">
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-white/40">What people can share</h3>
            <div className="bg-white/5 rounded-2xl overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-white/5">
                <div>
                  <div className="text-sm font-medium">Allow story sharing to messages</div>
                  <div className="text-[10px] text-white/40">People can share your story in a message</div>
                </div>
                <button className="w-10 h-5 rounded-full bg-brand-primary relative">
                  <div className="absolute top-0.5 left-5.5 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Allow sharing to stories</div>
                  <div className="text-[10px] text-white/40">People can add your posts to their stories</div>
                </div>
                <button className="w-10 h-5 rounded-full bg-brand-primary relative">
                  <div className="absolute top-0.5 left-5.5 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>
            </div>
            
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Remixes</h3>
            <div className="bg-white/5 rounded-2xl overflow-hidden">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Allow remixes of Reels</div>
                  <div className="text-[10px] text-white/40">People can create remixes using your reels</div>
                </div>
                <button className="w-10 h-5 rounded-full bg-brand-primary relative">
                  <div className="absolute top-0.5 left-5.5 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[130] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10 flex items-center gap-4">
        <button onClick={onClose} className="p-2 rounded-full bg-black/5 border border-black/10">
          <ArrowLeft className="w-6 h-6 text-black" />
        </button>
        <h2 className="text-xl font-bold text-black">{category}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 no-scrollbar bg-white">
        {renderContent()}
      </div>
    </motion.div>
  );
};

const SettingsModal = ({ onClose, onEditProfile, onLogout, showToast, onCategorySelect }: { onClose: () => void; onEditProfile: () => void; onLogout: () => void; showToast: (m: string) => void; onCategorySelect: (c: string) => void; key?: string | number }) => {
  const sections = [
    {
      title: 'Your Account',
      options: [
        { icon: Shield, label: 'Account Centre', desc: 'Password, security, personal details', action: () => onCategorySelect('Account Centre'), color: 'text-brand-primary' },
      ]
    },
    {
      title: 'How you use Vibeo',
      options: [
        { icon: Bookmark, label: 'Saved Content', desc: 'Collections, private library, offline', action: () => onCategorySelect('Saved Content'), color: 'text-brand-primary' },
        { icon: Archive, label: 'Archive', desc: 'Stories, posts, and reels you\'ve archived', action: () => onCategorySelect('Archive') },
        { icon: Activity, label: 'Your activity', desc: 'Interactions, history, and more', action: () => onCategorySelect('Your activity') },
        { icon: Bell, label: 'Notifications', desc: 'Push, email, SMS', action: () => onCategorySelect('Notifications') },
        { icon: Clock, label: 'Time spent', desc: 'Daily limit, reminders, and dashboard', action: () => onCategorySelect('Time spent') },
      ]
    },
    {
      title: 'What you see',
      options: [
        { icon: Star, label: 'Favorites', desc: 'Manage accounts in your favorites list', action: () => onCategorySelect('Favorites') },
        { icon: BellOff, label: 'Muted accounts', desc: 'Manage accounts you\'ve muted', action: () => onCategorySelect('Muted accounts') },
        { icon: HeartOff, label: 'Like and share counts', desc: 'Hide like counts on posts', action: () => onCategorySelect('Like counts') },
        { icon: Settings2, label: 'Content preferences', desc: 'Manage suggested content and sensitive media', action: () => onCategorySelect('Content preferences') },
      ]
    },
    {
      title: 'Who can see your content',
      options: [
        { icon: Lock, label: 'Account privacy', desc: 'Public/Private account', action: () => onCategorySelect('Account privacy') },
        { icon: Star, label: 'Close Friends', desc: 'Manage your close friends list', action: () => onCategorySelect('Close Friends') },
        { icon: Ban, label: 'Blocked', desc: 'Manage accounts you\'ve blocked', action: () => onCategorySelect('Blocked') },
        { icon: EyeOff, label: 'Hide story and live', desc: 'Hide your content from specific people', action: () => onCategorySelect('Hide story and live') },
        { icon: ShieldCheck, label: 'Teen Safety Engine', desc: 'Privacy Shield, Time Guardian, Vibe Filter', action: () => onCategorySelect('Teen Safety Engine'), color: 'text-brand-accent' },
      ]
    },
    {
      title: 'How others can interact with you',
      options: [
        { icon: MessageSquare, label: 'Messages and story replies', desc: 'Control who can message you', action: () => onCategorySelect('Messages') },
        { icon: AtSign, label: 'Tags and mentions', desc: 'Control who can tag or mention you', action: () => onCategorySelect('Tags and mentions') },
        { icon: MessageCircle, label: 'Comments', desc: 'Manage comment settings and filters', action: () => onCategorySelect('Comments') },
        { icon: Share2, label: 'Sharing and remixes', desc: 'Control how your content is shared', action: () => onCategorySelect('Sharing') },
        { icon: UserX, label: 'Restricted accounts', desc: 'Manage accounts with limited access', action: () => onCategorySelect('Restricted accounts') },
        { icon: Type, label: 'Hidden words', desc: 'Filter offensive words and phrases', action: () => onCategorySelect('Hidden words') },
      ]
    },
    {
      title: 'For Professionals',
      options: [
        { icon: Camera, label: 'Creative Studio', desc: 'Capture, edit, AI tools, drafts', action: () => onCategorySelect('Creative Studio'), color: 'text-brand-accent' },
      ]
    },
    {
      title: 'More info and support',
      options: [
        { icon: User, label: 'Account', desc: 'Edit profile, bio, links', action: onEditProfile },
        { icon: ShieldAlert, label: 'Copyright Takedown', desc: 'Report copyright infringement', action: () => window.open('https://www.iprs.org/contact-us/', '_blank') },
        { icon: LogOut, label: 'Log Out', desc: 'Sign out of Vibeo', color: 'text-red-500', action: onLogout },
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[120] bg-white flex flex-col"
    >
      <div className="p-6 pt-24 border-b border-black/10 flex items-center gap-4">
        <button onClick={onClose} className="p-2 rounded-full bg-black/5 border border-black/10">
          <ArrowLeft className="w-6 h-6 text-black" />
        </button>
        <h2 className="text-xl font-bold text-black">Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar bg-white">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-black/40">{section.title}</h3>
            <div className="space-y-1">
              {section.options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => {
                    if (opt.action) opt.action();
                    if (opt.label === 'Account' || opt.label === 'Log Out') {
                      onClose();
                    }
                  }}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-black/5 transition-colors text-left group"
                >
                  <div className={cn("p-3 rounded-xl bg-black/5 group-hover:bg-black/10 transition-colors", opt.color)}>
                    <opt.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className={cn("font-bold", opt.color)}>{opt.label}</div>
                    <div className="text-xs text-black/40">{opt.desc}</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-black/10 group-hover:text-black/40 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [pendingChatUid, setPendingChatUid] = useState<string | null>(null);
  const [createInitialMode, setCreateInitialMode] = useState<'post' | 'story' | 'reel' | 'live'>('reel');
  const [posts, setPosts] = useState<Post[]>([]);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [viewingUser, setViewingUser] = useState<string | null>(null);
  const [viewingFollowersOf, setViewingFollowersOf] = useState<string | null>(null);
  const [viewingLikesOfPostId, setViewingLikesOfPostId] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeSubSetting, setActiveSubSetting] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isMessagingOpen, setIsMessagingOpen] = useState(false);
  const [showActivities, setShowActivities] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);
  const [savedPosts, setSavedPosts] = useState<Post[]>([]);
  const [quickSharePost, setQuickSharePost] = useState<Post | null>(null);
  const [teenMode, setTeenMode] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const currentScrollY = e.currentTarget.scrollTop;
    if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
      setShowHeader(false);
    } else {
      setShowHeader(true);
    }
    lastScrollY.current = currentScrollY;
  };
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState({
    uid: '',
    username: '',
    name: '',
    bio: '',
    avatar: '',
    avatarUrl: ''
  });

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch or create user profile
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data() as any);
        } else {
          const newProfile = {
            uid: user.uid,
            username: user.email?.split('@')[0] || 'user_' + user.uid.slice(0, 5),
            name: user.displayName || 'Vibeo User',
            bio: 'New to Vibeo!',
            avatar: (user.displayName?.[0] || 'U').toUpperCase(),
            avatarUrl: user.photoURL || '',
            createdAt: serverTimestamp()
          };
          await setDoc(doc(db, 'users', user.uid), newProfile);
          setUserProfile(newProfile as any);
        }
      }
      setIsAuthReady(true);
      setLoading(false);
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribeAuth();
    };
  }, []);

  useEffect(() => {
    if (!isAuthReady || !currentUser) return;

    // Real-time posts listener
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(50));
    const unsubscribePosts = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Post[];
      setPosts(postsData);
      postsData.forEach(post => cacheContent(post));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'posts');
    });

    // Real-time notifications (activities) listener
    const notifQ = query(
      collection(db, 'notifications'), 
      where('recipientUid', '==', currentUser.uid),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const unsubscribeNotifs = onSnapshot(notifQ, (snapshot) => {
      const notifsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setActivities(notifsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'notifications');
    });

    return () => {
      unsubscribePosts();
      unsubscribeNotifs();
    };
  }, [isAuthReady, currentUser]);


  const syncOfflineActions = async () => {
    if (!navigator.onLine) return;
    
    setIsSyncing(true);
    try {
      const queue = await getOfflineQueue();
      if (queue.length > 0) {
        await fetch('/api/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ queue }),
        });
        await clearOfflineQueue();
        console.log("Sync complete!");
      }
    } catch (err) {
      console.error("Sync failed", err);
    } finally {
      setIsSyncing(false);
    }
  };

  if (!isAuthReady || loading) {
    return (
      <div className="h-screen w-screen bg-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!currentUser) {
    return <LoginView />;
  }

  return (
    <div className="h-screen w-screen flex flex-col relative bg-white overflow-hidden">
      {/* Header */}
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: (showHeader && activeTab !== 'reels') ? 0 : -100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="absolute top-0 left-0 right-0 z-40 px-6 py-8 flex items-center justify-between pointer-events-none"
      >
        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => setShowActivities(!showActivities)} 
            className={cn("p-2 rounded-full transition-colors", showActivities ? "bg-brand-primary/10 text-brand-primary" : "bg-black/5 text-black/40")}
          >
            <Bell className={cn("w-6 h-6", showActivities && "fill-current")} />
          </button>
        </div> 
        
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-auto">
          <h1 className="font-display text-2xl font-bold tracking-tighter text-black">Vibeo</h1>
          <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => setIsMessagingOpen(true)}
            className="text-black hover:text-brand-primary transition-colors relative"
          >
            <MessageCircle className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-primary rounded-full border-2 border-white" />
          </button>
        </div>
      </motion.div>

      {isOffline && <OfflineBanner onSync={syncOfflineActions} isSyncing={isSyncing} />}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-scroll snap-y snap-mandatory no-scrollbar">
        {viewingUser ? (
          <UserProfileView 
            username={viewingUser} 
            onBack={() => setViewingUser(null)} 
            isOffline={isOffline} 
            posts={posts} 
            onShowFollowers={setViewingFollowersOf}
            onPostClick={setSelectedPost}
            isOwnProfile={viewingUser === userProfile.username}
            userProfile={userProfile}
            onEditProfile={() => setIsEditingProfile(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onStartChat={(uid) => {
              setPendingChatUid(uid);
              setViewingUser(null);
              setIsMessagingOpen(true);
            }}
            showToast={setToast}
            onScroll={handleScroll}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeView 
                isOffline={isOffline} 
                onUserClick={setViewingUser} 
                onOpenMessages={() => setIsMessagingOpen(true)}
                userProfile={userProfile}
                onAddStory={() => {
                  setCreateInitialMode('story');
                  setActiveTab('create');
                }}
                onScroll={handleScroll}
              />
            )}

            {activeTab === 'reels' && (
              <>
                {loading ? (
                  <div className="h-full w-full flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  posts.filter(p => p.mode === 'reel' || p.type === 'video').length > 0 ? (
                    posts.filter(p => p.mode === 'reel' || p.type === 'video').map((post) => (
                      <PulsePost 
                        key={post.id} 
                        post={post} 
                        isOffline={isOffline} 
                        onUserClick={setViewingUser} 
                        onShowLikes={setViewingLikesOfPostId}
                        onSave={(p) => {
                          const isSaved = savedPosts.some(s => s.id === p.id);
                          if (isSaved) {
                            setSavedPosts(savedPosts.filter(s => s.id !== p.id));
                            setToast('Removed from saved');
                          } else {
                            setSavedPosts([...savedPosts, p]);
                            setToast('Saved to your library');
                          }
                        }}
                        isSaved={savedPosts.some(s => s.id === post.id)}
                        onQuickShare={setQuickSharePost}
                        userProfile={userProfile}
                      />
                    ))
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center p-12 text-center">
                      <Zap className="w-16 h-16 text-brand-primary mb-4 opacity-20" />
                      <h3 className="text-xl font-bold mb-2">No Reels Yet</h3>
                      <p className="text-black/40 text-sm mb-8">Be the first to share a reel with the world!</p>
                      <button 
                        onClick={() => {
                          setCreateInitialMode('reel');
                          setActiveTab('create');
                        }}
                        className="px-8 py-3 bg-brand-primary text-white rounded-full font-bold shadow-lg shadow-brand-primary/20"
                      >
                        Create Reel
                      </button>
                    </div>
                  )
                )}
              </>
            )}

            {activeTab === 'create' && (
              <CreateView 
                isOffline={isOffline} 
                onPostCreated={() => setActiveTab('home')} 
                userProfile={userProfile}
                initialMode={createInitialMode}
              />
            )}

            {activeTab === 'search' && (
              <DiscoverView isOffline={isOffline} onUserClick={setViewingUser} onPostClick={setSelectedPost} userProfile={userProfile} onScroll={handleScroll} />
            )}

            {activeTab === 'profile' && (
              <UserProfileView 
                username={userProfile.username} 
                onBack={() => setActiveTab('home')} 
                isOffline={isOffline} 
                posts={posts}
                onShowFollowers={setViewingFollowersOf}
                onPostClick={setSelectedPost}
                isOwnProfile={true}
                onEditProfile={() => setIsEditingProfile(true)}
                onOpenSettings={() => setIsSettingsOpen(true)}
                userProfile={userProfile}
                onStartChat={(uid) => {
                  setPendingChatUid(uid);
                  setIsMessagingOpen(true);
                }}
                showToast={setToast}
                onScroll={handleScroll}
              />
            )}
          </>
        )}
      </main>

      <Navigation 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          if (tab === 'create') setCreateInitialMode('reel');
          setActiveTab(tab);
        }} 
        userProfile={userProfile}
      />

      <AnimatePresence mode="wait">
        {isEditingProfile && (
          <EditProfileModal 
            key="edit-profile-modal"
            profile={userProfile} 
            onSave={(p) => {
              setUserProfile(p);
              setIsEditingProfile(false);
            }} 
            onClose={() => setIsEditingProfile(false)} 
          />
        )}
        {viewingFollowersOf && (
          <FollowersListView 
            key={`followers-${viewingFollowersOf}`}
            username={viewingFollowersOf} 
            onBack={() => setViewingFollowersOf(null)} 
            onUserClick={setViewingUser}
          />
        )}
        {viewingLikesOfPostId && (
          <LikesListView 
            key={`likes-${viewingLikesOfPostId}`}
            postId={viewingLikesOfPostId} 
            onBack={() => setViewingLikesOfPostId(null)} 
            onUserClick={setViewingUser}
          />
        )}
        {isSettingsOpen && (
          <SettingsModal 
            key="settings-modal"
            onClose={() => setIsSettingsOpen(false)} 
            onEditProfile={() => setIsEditingProfile(true)}
            onLogout={async () => {
              await logout();
              setToast('Logged out successfully');
              setIsSettingsOpen(false);
              setActiveTab('home');
            }}
            showToast={setToast}
            onCategorySelect={setActiveSubSetting}
          />
        )}
        {activeSubSetting && (
          <SubSettingsModal 
            key={`subsetting-${activeSubSetting}`}
            category={activeSubSetting} 
            onClose={() => setActiveSubSetting(null)} 
            showToast={setToast}
            savedPosts={savedPosts}
            teenMode={teenMode}
            setTeenMode={setTeenMode}
          />
        )}
        {selectedPost && (
          <PostDetailModal 
            key={`post-detail-${selectedPost.id}`}
            post={selectedPost} 
            onClose={() => setSelectedPost(null)} 
            isOffline={isOffline} 
            onUserClick={(u) => {
              setViewingUser(u);
              setSelectedPost(null);
            }} 
            onShowLikes={setViewingLikesOfPostId}
            onSave={(p) => {
              const isSaved = savedPosts.some(s => s.id === p.id);
              if (isSaved) {
                setSavedPosts(savedPosts.filter(s => s.id !== p.id));
                setToast('Removed from saved');
              } else {
                setSavedPosts([...savedPosts, p]);
                setToast('Saved to your library');
              }
            }}
            isSaved={savedPosts.some(s => s.id === selectedPost.id)}
            onQuickShare={setQuickSharePost}
            userProfile={userProfile}
          />
        )}
        {quickSharePost && (
          <QuickShareOverlay 
            post={quickSharePost} 
            onClose={() => setQuickSharePost(null)} 
            onShare={(user) => {
              setToast(`Sent to @${user}!`);
              setQuickSharePost(null);
            }}
          />
        )}
        {isMessagingOpen && (
          <MessagingView 
            onBack={() => setIsMessagingOpen(false)} 
            onUserClick={setViewingUser}
            userProfile={userProfile}
            pendingChatUid={pendingChatUid}
            onChatStarted={() => setPendingChatUid(null)}
          />
        )}
        {showActivities && (
          <ActivitiesOverlay 
            activities={activities}
            onClose={() => setShowActivities(false)}
            onUserClick={setViewingUser}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
