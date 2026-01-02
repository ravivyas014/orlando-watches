import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { watches } from "@/data/watches";

interface SearchDialogProps {
  trigger?: React.ReactNode;
}

const SearchDialog = ({ trigger }: SearchDialogProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(watches);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim() === "") {
      setResults(watches.slice(0, 6));
    } else {
      const filtered = watches.filter(
        (watch) =>
          watch.name.toLowerCase().includes(query.toLowerCase()) ||
          watch.brand.toLowerCase().includes(query.toLowerCase()) ||
          watch.category.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const handleSelect = (slug: string) => {
    setOpen(false);
    setQuery("");
    navigate(`/watch/${slug}`);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-gold">
            <Search className="w-5 h-5" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl bg-background/95 backdrop-blur-xl border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-heading">Search Watches</DialogTitle>
        </DialogHeader>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name, brand, or collection..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 pr-10 h-12 bg-muted/50 border-border focus:border-gold"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        
        <div className="mt-4 max-h-80 overflow-y-auto space-y-2">
          {results.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No watches found matching "{query}"</p>
          ) : (
            results.map((watch) => (
              <button
                key={watch.id}
                onClick={() => handleSelect(watch.slug)}
                className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors text-left group"
              >
                <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gold uppercase tracking-wider">{watch.brand}</p>
                  <p className="font-medium text-foreground truncate">{watch.name}</p>
                  <p className="text-sm text-muted-foreground">{watch.price}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;
